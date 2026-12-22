$token = "freellmapi-8ee8eb05311f4e27cd5659cf39e262b3bf4df2d4cdb5c105"
$models = @("nemotron-3-ultra-550b", "qwen3.8-flash-next", "gemini-3.8-flash", "glm-5.3-flash", "qwen3-8-27b", "gemma-4-26b-a4b", "llama-4-scout")
$working = $null
foreach ($m in $models) {
    $body = '{"model":"' + $m + '","messages":[{"role":"user","content":"hi"}],"max_tokens":5,"tools":[{"type":"function","function":{"name":"test","parameters":{"type":"object","properties":{}}}}]}'
    try {
        $r = Invoke-RestMethod -Uri "http://localhost:3001/v1/chat/completions" -Method Post -Headers @{"Authorization"="Bearer $token"; "Content-Type"="application/json"} -Body $body -TimeoutSec 15
        Write-Host "Using model: $m"
        $working = $m
        break
    } catch {
        Write-Host "Skipping $m"
    }
}
if (-not $working) {
    Write-Host "No working model found. Wait a few minutes and try again."
    exit
}
$env:ANTHROPIC_BASE_URL = "http://localhost:3001"
$env:ANTHROPIC_AUTH_TOKEN = $token
$env:ANTHROPIC_MODEL = $working
$env:CLAUDE_CODE_AUTO_MODE_SERVER = "0"
Remove-Item Env:\ANTHROPIC_API_KEY -ErrorAction SilentlyContinue
cd "C:\Users\Asish Kumar Hembram\StudyBridge"
claude
