#!/usr/bin/env pwsh
Set-Location "C:\Users\k\OneDrive\Desktop\empmms\server"
Write-Host "Starting backend server from: $(Get-Location)"
node index.js
