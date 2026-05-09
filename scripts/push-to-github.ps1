# Usage (из корня проекта): .\scripts\push-to-github.ps1 -RepoName "cleanspace-landing"
param(
  [Parameter(Mandatory = $true)]
  [string]$RepoName,
  [ValidateSet('public', 'private')]
  [string]$Visibility = 'public'
)

$ErrorActionPreference = 'Stop'
$env:Path =
  [System.Environment]::GetEnvironmentVariable('Path', 'Machine') +
  ';' +
  [System.Environment]::GetEnvironmentVariable('Path', 'User')

$root = Resolve-Path (Join-Path $PSScriptRoot '..')
Set-Location $root

gh auth status *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Error 'Сначала выполните в терминале: gh auth login'
}

gh repo create $RepoName --$Visibility --source=. --remote=origin --push
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}
