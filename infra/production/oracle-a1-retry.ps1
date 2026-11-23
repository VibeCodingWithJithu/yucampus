# Keeps asking Oracle Cloud for a free Ampere (VM.Standard.A1.Flex) server until it gets one, then stops.
# Oracle's free Ampere servers in India are often "Out of capacity"; capacity frees up at random times.
#
# Needs: the Oracle CLI (py -m pip install --user oci-cli) and an API key in %USERPROFILE%\.oci\config
# (Oracle console: profile icon -> My profile -> API keys -> Add API key). See docs/DEPLOY.md.
#
# Run:  powershell -ExecutionPolicy Bypass -File infra\production\oracle-a1-retry.ps1
# Leave the window open. It finds the region, network and Ubuntu image by itself, so nothing here is secret.

param(
  [int]$Ocpus = 1,             # Always Free allows up to 4 in total
  [int]$MemoryGb = 6,          # Always Free allows up to 24 in total
  [int]$BootGb = 100,          # Always Free allows 200 GB of disks in total (the 1 GB Micro server uses about 47)
  [int]$WaitSeconds = 150,     # between tries; much faster and Oracle answers "TooManyRequests"
  [string]$Name = 'yucampus',
  [string]$PublicKey = "$env:USERPROFILE\.ssh\oracle.pub"
)

$ErrorActionPreference = 'Continue'
$env:OCI_CLI_SUPPRESS_FILE_PERMISSIONS_WARNING = 'True'
$Shape = 'VM.Standard.A1.Flex'
$Log = "$env:USERPROFILE\oracle-a1-retry.log"

$oci = (Get-Command oci -ErrorAction SilentlyContinue).Source
if (-not $oci) { $oci = "$env:APPDATA\Python\Python310\Scripts\oci.exe" }
if (-not (Test-Path $oci)) { throw "Oracle CLI not found. Install it with: py -m pip install --user oci-cli" }
if (-not (Test-Path $PublicKey)) { throw "SSH public key not found: $PublicKey" }

function Write-Log([string]$text) {
  $line = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')  $text"
  Write-Host $line
  Add-Content -Path $Log -Value $line
}

# Runs the CLI and returns its JSON answer as an object (stops the script on an error).
function Invoke-Oci([string[]]$arguments) {
  $out = & $oci @arguments 2>&1 | ForEach-Object { "$_" }
  if ($LASTEXITCODE -ne 0) { throw "oci $($arguments[0..2] -join ' ') failed: $(($out -join ' ') -replace '\s+', ' ')" }
  $start = [array]::FindIndex([string[]]$out, [Predicate[string]] { param($line) $line -match '^\s*[\{\[]' })
  if ($start -ge 0) { return ($out[$start..($out.Count - 1)] -join "`n") | ConvertFrom-Json }
}

# The root compartment is the tenancy itself.
$config = Get-Content "$env:USERPROFILE\.oci\config" -ErrorAction Stop
$tenancy = (($config | Where-Object { $_ -match '^\s*tenancy\s*=' }) -split '=', 2)[1].Trim()

$ad = (Invoke-Oci @('iam', 'availability-domain', 'list', '--compartment-id', $tenancy)).data[0].name
$subnet = (Invoke-Oci @('network', 'subnet', 'list', '--compartment-id', $tenancy, '--all')).data |
  Where-Object { $_.'lifecycle-state' -eq 'AVAILABLE' -and -not $_.'prohibit-public-ip-on-vnic' } |
  Select-Object -First 1
if (-not $subnet) { throw 'No public subnet found. Create the server once in the console (it makes one), then run this again.' }
$image = (Invoke-Oci @('compute', 'image', 'list', '--compartment-id', $tenancy, '--operating-system', 'Canonical Ubuntu',
    '--operating-system-version', '24.04', '--shape', $Shape, '--sort-by', 'TIMECREATED', '--sort-order', 'DESC')).data |
  Where-Object { $_.'display-name' -notmatch 'Minimal' } | Select-Object -First 1
if (-not $image) { throw 'No Ubuntu 24.04 image for Ampere found.' }

# The size is passed as a file: Windows PowerShell 5.1 mangles quotes in JSON arguments.
$shapeFile = Join-Path $env:TEMP 'oracle-a1-shape.json'
[IO.File]::WriteAllText($shapeFile, "{`"ocpus`": $Ocpus, `"memoryInGBs`": $MemoryGb}")

Write-Log "Trying for $Shape ($Ocpus OCPU, $MemoryGb GB, $BootGb GB disk) in $ad"
Write-Log "Subnet $($subnet.'display-name'), image $($image.'display-name'). Every $WaitSeconds s. Ctrl+C stops."

$try = 0
while ($true) {
  $try++

  # A try whose answer got lost may still have made the server: never make a second one. If Oracle or the
  # internet is briefly unreachable (e.g. the PC just woke up), log it and try again instead of stopping.
  try {
    $existing = (Invoke-Oci @('compute', 'instance', 'list', '--compartment-id', $tenancy, '--all')).data |
      Where-Object { $_.shape -eq $Shape -and $_.'lifecycle-state' -notin @('TERMINATED', 'TERMINATING') } |
      Select-Object -First 1
  } catch {
    Write-Log "Try $try`: could not reach Oracle ($($_.Exception.Message.Substring(0, [Math]::Min(200, $_.Exception.Message.Length)))). Next try in $WaitSeconds s."
    Start-Sleep -Seconds ($WaitSeconds + (Get-Random -Maximum 30))
    continue
  }
  if ($existing) { $id = $existing.id; break }

  $out = & $oci compute instance launch --compartment-id $tenancy --availability-domain $ad --shape $Shape `
    --shape-config "file://$shapeFile" --image-id $image.id --subnet-id $subnet.id --assign-public-ip true `
    --display-name $Name --ssh-authorized-keys-file $PublicKey --boot-volume-size-in-gbs $BootGb 2>&1 |
    ForEach-Object { "$_" }
  $text = $out -join "`n"

  if ($LASTEXITCODE -eq 0) { $id = (($out | Where-Object { $_ -notmatch '^\s*(WARNING|ServiceError)' }) -join "`n" | ConvertFrom-Json).data.id; break }

  if ($text -match 'capacity|TooManyRequests|InternalError|timed out|timeout|Connection|temporarily') {
    $reason = if ($text -match 'capacity') { 'out of capacity' } elseif ($text -match 'TooManyRequests') { 'too many requests' } else { 'temporary error' }
    Write-Log "Try $try`: $reason. Next try in $WaitSeconds s."
    Start-Sleep -Seconds ($WaitSeconds + (Get-Random -Maximum 30))
    continue
  }

  # Anything else (wrong key, over the free limit, ...) will not fix itself by trying again.
  Write-Log "Try $try stopped with an error that will not go away by retrying:"
  Write-Log $text
  exit 1
}

Write-Log "GOT IT. Server $id is starting; waiting for its IP address..."
$ip = $null
for ($i = 0; $i -lt 40 -and -not $ip; $i++) {
  Start-Sleep -Seconds 15
  $vnics = & $oci compute instance list-vnics --instance-id $id 2>$null
  if ($LASTEXITCODE -eq 0 -and $vnics) { $ip = (($vnics -join "`n") | ConvertFrom-Json).data[0].'public-ip' }
}
Write-Log "Public IP: $ip   Connect: ssh -i `"$env:USERPROFILE\.ssh\oracle.key`" ubuntu@$ip"

[Console]::Beep(880, 400); [Console]::Beep(1175, 600)
Add-Type -AssemblyName System.Windows.Forms
[void][System.Windows.Forms.MessageBox]::Show("Oracle Ampere server created.`nIP: $ip`nUser: ubuntu", 'YuCampus server ready')
