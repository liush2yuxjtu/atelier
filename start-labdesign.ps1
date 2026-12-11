# Keep LabDesign (Atelier) listening on 127.0.0.1:43173
$ErrorActionPreference = 'Stop'
$cwd = 'C:\inetpub\wwwroot\atelier'
$port = 43173

function Test-PortOpen([int]$Port) {
  try {
    $c = New-Object System.Net.Sockets.TcpClient
    $c.Connect('127.0.0.1', $Port)
    $c.Close()
    return $true
  } catch {
    return $false
  }
}

if (Test-PortOpen $port) {
  Write-Output "LabDesign already listening on :$port"
  exit 0
}

$env:NODE_ENV = 'production'
$env:PORT = "$port"
Start-Process -FilePath 'node' `
  -ArgumentList 'node_modules\next\dist\bin\next','start',"--port","$port",'--hostname','127.0.0.1' `
  -WorkingDirectory $cwd `
  -WindowStyle Hidden

Start-Sleep -Seconds 3
if (Test-PortOpen $port) {
  Write-Output "LabDesign started on :$port"
  exit 0
}
Write-Error "LabDesign failed to bind :$port"
exit 1
