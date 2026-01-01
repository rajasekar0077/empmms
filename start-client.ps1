#!/usr/bin/env pwsh
Set-Location "C:\Users\k\OneDrive\Desktop\empmms\client"
Write-Host "Starting client from: $(Get-Location)"
npx vite --host 0.0.0.0
