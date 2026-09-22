param([Parameter(Mandatory)][string]$Label, [Parameter(Mandatory)][string]$Text, [int]$Beams = 5, [string]$ExpectedFamily = 'indextts-2-5', [string]$DeploymentId, [string]$VoiceId, [ValidateSet('emotion_vector','none','qwen_template','audio_ref')][string]$EmotionMode='emotion_vector', [string]$Language='EN')
$ErrorActionPreference = 'Stop'
$base = 'http://127.0.0.1:3000/api/v1/extensions/nexus.audio.emotiontts'
$evidence = $PSScriptRoot
if (-not $DeploymentId) { $DeploymentId = (Get-Content "$evidence/verification-deployment.json" -Raw | ConvertFrom-Json).deploymentId }
if (-not $VoiceId) { $VoiceId = (Get-Content "$evidence/verification-voice.json" -Raw | ConvertFrom-Json).voiceAssetId }
if (Test-Path "$evidence/$Label-created.json") { throw 'Preserve earlier attempt artifacts' }
$emotion = switch ($EmotionMode) {
    'none' { @{mode='none'} }
    'audio_ref' { @{mode='audio_ref';audioRefVoiceAssetId=$VoiceId;emotionAlpha=0.65} }
    'qwen_template' { @{mode='qwen_template';qwenTemplate='Speak with gentle happiness and hope: {seg}';emotionAlpha=0.65} }
    default { @{mode='emotion_vector';vector=@(0.0,0.0,0.2,0.0,0.0,0.3,0.0,0.5);emotionAlpha=0.65} }
}
$body = @{
    script=$Text; parserMode='raw_text'; outputFormat='wav'; cachePolicy='force_regenerate'
    seedStrategy='fixed'; baseSeed=42; speedFactor=1.0
    generation=@{num_beams=$Beams; speech_render_policy='phrases-v1'; max_text_tokens_per_segment=80; temperature=0.8; top_p=0.8;lang=$Language}
    prebuiltSegments=@(@{text=$Text; voice_asset_id=$VoiceId; speaker_label=$Label; emotion=$emotion})
} | ConvertTo-Json -Depth 12
$body | Set-Content "$evidence/$Label-request.json"
$clock = [Diagnostics.Stopwatch]::StartNew()
$created = Invoke-RestMethod "$base/deployments/$DeploymentId/runs" -Method Post -ContentType 'application/json' -Body $body
$created | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Label-created.json"
$runId = $created.runId
Write-Output "START label=$Label run=$runId beams=$Beams expected=$ExpectedFamily"
$checkedIdentity = $false
$lastReported = -30
do {
    $run = Invoke-RestMethod "$base/deployments/$DeploymentId/runs/$runId"
    $run | ConvertTo-Json -Depth 15 | Set-Content "$evidence/$Label-run.json"
    [pscustomobject]@{utc=[DateTime]::UtcNow.ToString('o');elapsedSeconds=$clock.Elapsed.TotalSeconds;status=$run.status;startedAt=$run.startedAt;finishedAt=$run.finishedAt} | Export-Csv "$evidence/$Label-timeline.csv" -Append -NoTypeInformation
    if ($run.status -eq 'running' -and -not $checkedIdentity) {
        $handshake = Invoke-RestMethod "$base/runtime/handshake"
        $handshake | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Label-handshake.json"
        if ($handshake.modelFamilyId -ne $ExpectedFamily) {
            Invoke-RestMethod "$base/deployments/$DeploymentId/runs/$runId/cancel" -Method Post | Out-Null
            throw "Wrong runtime family $($handshake.modelFamilyId)"
        }
        $checkedIdentity = $true
        Get-CimInstance Win32_Process -Filter "Name = 'python.exe'" | Where-Object { $_.CommandLine -like '*-m emotion_tts_worker*' } | Select-Object ProcessId,ParentProcessId,ExecutablePath,CommandLine,CreationDate | ConvertTo-Json -Depth 5 | Set-Content "$evidence/$Label-processes.json"
        Invoke-RestMethod "$base/runtime/health" | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Label-active-health.json"
    }
    if ($clock.Elapsed.TotalSeconds - $lastReported -ge 20) {
        Write-Output "PROGRESS $Label status=$($run.status) elapsed=$([math]::Round($clock.Elapsed.TotalSeconds,1))s"
        $lastReported = $clock.Elapsed.TotalSeconds
    }
    if ($clock.Elapsed.TotalSeconds -gt 900) {
        Invoke-RestMethod "$base/deployments/$DeploymentId/runs/$runId/cancel" -Method Post | Out-Null
        throw 'Verification exceeded fifteen minutes'
    }
    if ($run.status -in @('queued','running')) { Start-Sleep -Seconds 2 }
} while ($run.status -in @('queued','running'))
[pscustomobject]@{runId=$runId;status=$run.status;beams=$Beams;wordCount=($Text -split '\s+' | Where-Object { $_ }).Count;queueSeconds=($run.startedAt-$run.queuedAt);synthesisSeconds=($run.finishedAt-$run.startedAt);elapsedSeconds=$clock.Elapsed.TotalSeconds} | ConvertTo-Json | Set-Content "$evidence/$Label-summary.json"
if ($run.status -ne 'completed') { throw "Verification failed: $($run.status), inspect $Label-run.json and host logs" }
if (-not $checkedIdentity) { throw 'Runtime identity was not observed during synthesis' }
if ($run.scriptSnapshot -cne $Text -or $run.utterances.Count -ne 1 -or $run.utterances[0].text -cne $Text) { throw 'Source text or one-utterance invariant changed' }
$audio = $run.utterances[0].audioArtifactRef
& ffprobe -v error -show_streams -show_format -of json $audio | Set-Content "$evidence/$Label-audio.json"
if ($LASTEXITCODE -ne 0) { throw 'WAV verification failed' }
Get-FileHash -LiteralPath $audio | ConvertTo-Json | Set-Content "$evidence/$Label-sha256.json"
& 'C:/Users/lazar/.nexus/extensions/nexus.audio.emotiontts/runtime/packages/.venv/Scripts/python.exe' "$evidence/audio-stats.py" $audio | Set-Content "$evidence/$Label-signal.json"
if ($LASTEXITCODE -ne 0) { throw 'Audio was empty, nonfinite or silent' }
Invoke-RestMethod "$base/runtime/health" | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Label-final-health.json"
Write-Output "COMPLETE label=$Label run=$runId audio=$audio"


