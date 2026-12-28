# Syncs public Supabase keys from .env into gitignored js/config.js for static browser use.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$envFile = Join-Path $root '.env'
$outFile = Join-Path $root 'js\config.js'

if (-not (Test-Path $envFile)) {
  throw ".env not found at $envFile. Copy .env.example to .env first."
}

$vars = @{}
Get-Content $envFile | ForEach-Object {
  $line = $_.Trim()
  if (-not $line -or $line.StartsWith('#')) { return }
  $idx = $line.IndexOf('=')
  if ($idx -gt 0) {
    $k = $line.Substring(0, $idx).Trim()
    $v = $line.Substring($idx + 1).Trim().Trim('"').Trim("'")
    $vars[$k] = $v
  }
}

$url = $vars['SUPABASE_URL']
$key = $vars['SUPABASE_PUBLISHABLE_KEY']
if (-not $key) { $key = $vars['SUPABASE_ANON_KEY'] }

if (-not $url -or -not $key) {
  throw "SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must be set in .env"
}

$js = @"
/* Auto-generated from .env (GITIGNORED - do not commit). Only put public/publishable client keys here. */
window.SMARTLEARN_CONFIG = {
  SUPABASE_URL: '$url',
  SUPABASE_ANON_KEY: '$key',
};
"@
Set-Content -Path $outFile -Value $js -Encoding UTF8
Write-Host "Updated $outFile from .env"
