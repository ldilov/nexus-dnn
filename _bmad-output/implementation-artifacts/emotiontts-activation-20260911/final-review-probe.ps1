param([string]$Prefix = 'final-review', [switch]$WaitForInference)
$ErrorActionPreference = 'Stop'
$base = 'http://127.0.0.1:3000/api/v1/extensions/nexus.audio.emotiontts'
$evidence = $PSScriptRoot
$dep = (Get-Content "$evidence/verification-deployment.json" -Raw | ConvertFrom-Json).deploymentId
if (Test-Path "$evidence/$Prefix-predecessor-created.json") { throw 'Preserve previous final-review attempt' }
$warmClock = [Diagnostics.Stopwatch]::StartNew()
do {
    $health = Invoke-RestMethod "$base/runtime/health"
    if ($health.modelLoaded) { break }
    if ($warmClock.Elapsed.TotalSeconds -gt 300) { throw 'Warmup exceeded five minutes' }
    Write-Output "WARMUP elapsed=$([math]::Round($warmClock.Elapsed.TotalSeconds)) badge=$($health.badge)"
    Start-Sleep -Seconds 5
} while ($true)
$health | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Prefix-warm-health.json"
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*-m emotion_tts_worker*' } | Select-Object ProcessId,ParentProcessId,ExecutablePath,CommandLine,CreationDate | ConvertTo-Json -Depth 5 | Set-Content "$evidence/$Prefix-worker-processes.json"
$body = Get-Content "$evidence/request-control-probe.json" -Raw | ConvertFrom-Json
$body.prebuiltSegments[0].speaker_label = 'Verification_final_review_cancel'
$request = $body | ConvertTo-Json -Depth 12
$request | Set-Content "$evidence/$Prefix-predecessor-request.json"
$created = Invoke-RestMethod "$base/deployments/$dep/runs" -Method Post -ContentType 'application/json' -Body $request
$created | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Prefix-predecessor-created.json"
$predId = $created.runId
Write-Output "PREDECESSOR $predId"
$probeClock = [Diagnostics.Stopwatch]::StartNew()
do {
    $pred = Invoke-RestMethod "$base/deployments/$dep/runs/$predId"
    if ($pred.status -notin @('queued','running')) { throw "Predecessor unexpectedly terminal: $($pred.status)" }
    if ($probeClock.Elapsed.TotalSeconds -gt 300) { throw 'Predecessor did not begin inference' }
    Start-Sleep -Milliseconds 500
} while ($pred.status -ne 'running' -or -not ($pred.utterances | Where-Object status -EQ 'running'))
if ($WaitForInference) {
    do {
        $inferLine = Get-Content "$evidence/final-review-host.stdout.log" | Where-Object { $_ -like "*req=$predId-batch*phrase 1/*" } | Select-Object -Last 1
        if ($inferLine) { break }
        if ($probeClock.Elapsed.TotalSeconds -gt 240) { throw 'No GPU inference within four minutes' }
        Start-Sleep -Seconds 2
    } while ($true)
    $inferLine | Set-Content "$evidence/$Prefix-inference-start.txt"
    Write-Output "INFERENCE_STARTED $inferLine"
    Start-Sleep -Seconds 2
} else {
    Start-Sleep -Seconds 10
}
$healthClock = [Diagnostics.Stopwatch]::StartNew()
$activeHealth = Invoke-RestMethod "$base/runtime/health"
$healthClock.Stop()
$activeHealth | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Prefix-active-health.json"
$body.script = 'The next journey begins now, with a clear voice and a calm heart.'
$body.prebuiltSegments[0].text = $body.script
$body.prebuiltSegments[0].speaker_label = 'Verification_final_review_successor'
$successorRequest = $body | ConvertTo-Json -Depth 12
$successorRequest | Set-Content "$evidence/$Prefix-successor-request.json"
$successor = Invoke-RestMethod "$base/deployments/$dep/runs" -Method Post -ContentType 'application/json' -Body $successorRequest
$successor | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Prefix-successor-created.json"
$nextId = $successor.runId
$before = Invoke-RestMethod "$base/deployments/$dep/runs/$nextId"
$before | ConvertTo-Json -Depth 12 | Set-Content "$evidence/$Prefix-successor-before-cancel.json"
if ($before.status -ne 'queued') { throw 'Successor did not queue behind predecessor' }
$cancelUtc = [DateTime]::UtcNow.ToString('o')
$cancelClock = [Diagnostics.Stopwatch]::StartNew()
$cancelResult = Invoke-RestMethod "$base/deployments/$dep/runs/$predId/cancel" -Method Post
$cancelClock.Stop()
$cancelResult | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Prefix-cancel-response.json"
[pscustomobject]@{predecessor=$predId;successor=$nextId;cancelUtc=$cancelUtc;cancelHttpMs=$cancelClock.Elapsed.TotalMilliseconds;activeHealthMs=$healthClock.Elapsed.TotalMilliseconds} | ConvertTo-Json | Set-Content "$evidence/$Prefix-control-timing.json"
Write-Output "CANCELLED_REQUEST predecessor=$predId successor=$nextId healthMs=$($healthClock.Elapsed.TotalMilliseconds)"
$lastReported = -30
do {
    $pred = Invoke-RestMethod "$base/deployments/$dep/runs/$predId"
    $next = Invoke-RestMethod "$base/deployments/$dep/runs/$nextId"
    $pred | ConvertTo-Json -Depth 15 | Set-Content "$evidence/$Prefix-predecessor-run.json"
    $next | ConvertTo-Json -Depth 15 | Set-Content "$evidence/$Prefix-successor-run.json"
    [pscustomobject]@{utc=[DateTime]::UtcNow.ToString('o');predecessorStatus=$pred.status;successorStatus=$next.status;predecessorFinishedAt=$pred.finishedAt;successorStartedAt=$next.startedAt} | Export-Csv "$evidence/$Prefix-status-timeline.csv" -Append -NoTypeInformation
    if ($probeClock.Elapsed.TotalSeconds - $lastReported -ge 15) {
        Write-Output "PROGRESS predecessor=$($pred.status) successor=$($next.status) elapsed=$([math]::Round($probeClock.Elapsed.TotalSeconds,1))"
        $lastReported = $probeClock.Elapsed.TotalSeconds
    }
    if ($probeClock.Elapsed.TotalSeconds -gt 300) { throw 'Final queue probe exceeded five minutes' }
    Start-Sleep -Milliseconds 500
} while ($pred.status -in @('queued','running') -or $next.status -in @('queued','running'))
if ($pred.status -ne 'cancelled' -or $next.status -ne 'completed') { throw "Unexpected terminal statuses $($pred.status)/$($next.status)" }
if ($pred.utterances.audioArtifactRef | Where-Object { $_ }) { throw 'Cancelled predecessor published audio' }
if ($next.startedAt -lt $pred.finishedAt) { throw 'Successor started before predecessor terminal' }
$outputDir = "C:/Users/lazar/.nexus/extensions/nexus.audio.emotiontts/runs/$dep/$predId"
$files = @(Get-ChildItem -LiteralPath $outputDir -File -Recurse -ErrorAction SilentlyContinue)
[pscustomobject]@{checkedUtc=[DateTime]::UtcNow.ToString('o');outputDirectory=$outputDir;fileCount=$files.Count;files=$files.FullName} | ConvertTo-Json -Depth 5 | Set-Content "$evidence/$Prefix-no-output.json"
if ($files.Count -ne 0) { throw 'Cancelled predecessor left files' }
$audio = $next.utterances[0].audioArtifactRef
& ffprobe -v error -show_streams -show_format -of json $audio | Set-Content "$evidence/$Prefix-successor-audio.json"
if ($LASTEXITCODE -ne 0) { throw 'Successor WAV validation failed' }
Get-FileHash -LiteralPath $audio | ConvertTo-Json | Set-Content "$evidence/$Prefix-successor-sha256.json"
Invoke-RestMethod "$base/runtime/health" | ConvertTo-Json -Depth 8 | Set-Content "$evidence/$Prefix-complete-health.json"
Write-Output "COMPLETE predecessor=$predId successor=$nextId audio=$audio"

