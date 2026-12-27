Write-Host "=== AFGI AUTONOMOUS ZERO-ERROR HEALER & DEPLOYER ===" -ForegroundColor Cyan

# 1. Ensure Ollama is running
if (-not (Get-Process -Name "ollama" -ErrorAction SilentlyContinue)) {
    Start-Process "ollama" -ArgumentList "serve" -WindowStyle Hidden
    Start-Sleep -Seconds 3
}

# 2. Loop until TypeScript & Next.js have 0 errors
$maxAttempts = 5
for ($i = 1; $i -le $maxAttempts; $i++) {
    Write-Host "`n[Attempt $i/$maxAttempts] Scanning entire project for errors..." -ForegroundColor Yellow
    $tscOutput = npx tsc --noEmit 2>&1 | Out-String
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Zero TypeScript errors across all files!" -ForegroundColor Green
        break
    }

    Write-Host "[FOUND ERRORS] Analyzing broken file..." -ForegroundColor Red
    Write-Host $tscOutput

    # Extract first broken file path
    if ($tscOutput -match '([a-zA-Z0-9_\-\./\\]+\.(tsx|ts|jsx|js))\(\d+,\d+\)') {
        $brokenFile = $matches[1]
        Write-Host "[AUTO-FIXING] Sending $brokenFile to local AI (qwen3:4b)..." -ForegroundColor Cyan
        
        $fileContent = Get-Content $brokenFile -Raw
        $prompt = "Fix ALL syntax, JSX, and TypeScript errors in the following Next.js file. Return ONLY the complete, valid, runnable code from start to finish without markdown blocks or explanations.`n`nERRORS:`n$tscOutput`n`nCODE:`n$fileContent"
        
        $body = @{
            model = "qwen3:4b"
            prompt = $prompt
            stream = $false
        } | ConvertTo-Json -Depth 4

        try {
            $res = Invoke-RestMethod -Uri "http://localhost:11434/api/generate" -Method Post -ContentType "application/json; charset=utf-8" -Body ([System.Text.Encoding]::UTF8.GetBytes($body))
            $cleanCode = $res.response -replace '(?s)<think>.*?</think>', '' -replace '^```[a-z]*\(\r?\n', '' -replace '\r\)?\n```$', ''
            if ($cleanCode.Trim().Length -gt 100) {
                Set-Content -Path $brokenFile -Value $cleanCode.Trim() -Encoding UTF8
                Write-Host "[UPDATED] $brokenFile repaired by qwen3:4b." -ForegroundColor Green
            }
        } catch {
            Write-Host "[ERROR] Failed to reach Ollama API: $_" -ForegroundColor Red
            break
        }
    } else {
        break
    }
}

# 3. Final Production Build & Auto-Deploy to afgiglobal.org
Write-Host "`n=== RUNNING FINAL PRODUCTION BUILD ===" -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -eq 0) {
    Write-Host "=== DEPLOYING TO AFGIGLOBAL.ORG ===" -ForegroundColor Green
    git add .
    git commit -m "auto-fix: resolve all build errors and deploy to afgiglobal.org"
    git push origin main
    Write-Host "[DONE] All errors fixed and live on afgiglobal.org!" -ForegroundColor Green
} else {
    Write-Host "[ALERT] Build still has an error. Copy the red error lines above." -ForegroundColor Red
}
