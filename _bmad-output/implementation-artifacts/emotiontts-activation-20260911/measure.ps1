param([int[]]$Beams = @(5, 7, 10), [string]$ResumeRunId)
$ErrorActionPreference = 'Stop'
$base = 'http://127.0.0.1:3000/api/v1/extensions/nexus.audio.emotiontts'
$evidence = $PSScriptRoot
$dep = (Get-Content "$evidence/verification-deployment.json" -Raw | ConvertFrom-Json).deploymentId
$voice = (Get-Content "$evidence/verification-voice.json" -Raw | ConvertFrom-Json).voiceAssetId
$passage = Get-Content "$evidence/passage.txt" -Raw
$worker = Get-CimInstance Win32_Process -Filter "name = 'python.exe'" | Where-Object { $_.CommandLine -like '*emotion_tts_worker*' -and $_.CommandLine -notlike '*packages*' }
if (@($worker).Count -ne 1) { throw 'Expected exactly one loaded worker' }
$workerPid = $worker.ProcessId
$counterPaths = @('\GPU Process Memory(*)\Dedicated Usage', '\GPU Process Memory(*)\Shared Usage', '\GPU Adapter Memory(*)\Dedicated Usage', '\GPU Adapter Memory(*)\Shared Usage')
foreach ($beam in $Beams) {
    if (-not $ResumeRunId -and (Test-Path "$evidence/created-beams-$beam.json")) {
        throw "Existing beam-$beam evidence must be preserved under a unique attempt name first"
    }
    $body = @{
        script=$passage; parserMode='raw_text'; outputFormat='wav'; cachePolicy='force_regenerate'
        seedStrategy='fixed'; baseSeed=42; speedFactor=1.0
        generation=@{num_beams=$beam; speech_render_policy='phrases-v1'; max_text_tokens_per_segment=80; temperature=0.8; top_p=0.8}
        prebuiltSegments=@(@{text=$passage; voice_asset_id=$voice; speaker_label="Verification_beams_$beam"; emotion=@{mode='emotion_vector';vector=@(0.0,0.0,0.2,0.0,0.0,0.3,0.0,0.5);emotionAlpha=0.65}})
    } | ConvertTo-Json -Depth 10
    $body | Set-Content "$evidence/request-beams-$beam.json"
    $clock = [Diagnostics.Stopwatch]::StartNew()
    if ($ResumeRunId) {
        $created = @{runId=$ResumeRunId}
    } else {
        $created = Invoke-RestMethod "$base/deployments/$dep/runs" -Method Post -ContentType 'application/json' -Body $body
        $created | ConvertTo-Json -Depth 8 | Set-Content "$evidence/created-beams-$beam.json"
    }
    $runId = $created.runId
    Write-Output "START beams=$beam run=$runId worker=$workerPid"
    $lastReported = -60
    do {
        $worker = Get-CimInstance Win32_Process -Filter "name = 'python.exe'" | Where-Object { $_.CommandLine -like '*emotion_tts_worker*' -and $_.CommandLine -notlike '*packages*' }
        $workerPid = $worker.ProcessId
        $samples = (Get-Counter -Counter $counterPaths -SampleInterval 1 -MaxSamples 1 -ErrorAction SilentlyContinue).CounterSamples | Where-Object { $_.Status -eq 0 -and ($_.Path -like '*gpu adapter memory*' -or $_.InstanceName -like "pid_${workerPid}_*") }
        foreach ($sample in $samples) {
            [pscustomobject]@{utc=[DateTime]::UtcNow.ToString('o');elapsedSeconds=$clock.Elapsed.TotalSeconds;beams=$beam;workerPid=$workerPid;path=$sample.Path;bytes=$sample.CookedValue} | Export-Csv "$evidence/memory-beams-$beam.csv" -Append -NoTypeInformation
        }
        $detail = Invoke-RestMethod "$base/deployments/$dep/runs/$runId"
        $detail | ConvertTo-Json -Depth 15 | Set-Content "$evidence/run-beams-$beam.json"
        if ($clock.Elapsed.TotalSeconds - $lastReported -ge 30) {
            Write-Output "PROGRESS beams=$beam status=$($detail.status) elapsed=$([math]::Round($clock.Elapsed.TotalSeconds,1))s"
            $lastReported = $clock.Elapsed.TotalSeconds
        }
        if ($clock.Elapsed.TotalSeconds -gt 1800) {
            Invoke-RestMethod "$base/deployments/$dep/runs/$runId/cancel" -Method Post | Out-Null
            throw "Measurement exceeded 30 minutes; cancelled verification run $runId"
        }
    } while ($detail.status -in @('queued','running'))
    $clock.Stop()
    [pscustomobject]@{beams=$beam;runId=$runId;status=$detail.status;observationSeconds=$clock.Elapsed.TotalSeconds;totalSeconds=($detail.finishedAt-$detail.queuedAt);queueSeconds=($detail.startedAt-$detail.queuedAt);synthesisSeconds=($detail.finishedAt-$detail.startedAt);workerPid=$workerPid;words=($passage -split '\s+' | Where-Object { $_ }).Count;resumedObservation=[bool]$ResumeRunId} | ConvertTo-Json | Set-Content "$evidence/summary-beams-$beam.json"
    Write-Output "FINISH beams=$beam status=$($detail.status) elapsed=$([math]::Round($clock.Elapsed.TotalSeconds,1))s"
    if ($detail.status -ne 'completed') { throw "Verification run failed; inspect run-beams-$beam.json before proceeding" }
}
