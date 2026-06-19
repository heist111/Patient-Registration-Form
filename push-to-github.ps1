<#
PowerShell helper to create a GitHub repo (requires GitHub CLI `gh`) and push the current folder.
Usage: .\push-to-github.ps1 -RepoName "patient-registration" -Description "hospital details"
#>
param(
  [string]$RepoName = "patient-registration",
  [string]$Description = "hospital details"
)

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "git is not installed or not in PATH. Install Git and try again."
  exit 1
}

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Host "GitHub CLI (gh) not found. Install from https://cli.github.com/ and authenticate (gh auth login)."
  exit 1
}

if (-not (Test-Path .git)) { git init }
git add .
git commit -m "Initial commit" -q

gh repo create $RepoName --public --description $Description --source . --remote origin --push
