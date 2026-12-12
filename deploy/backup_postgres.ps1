# Automated PostgreSQL backup script for Windows Server / Task Scheduler
param(
    [string]$BackupDir = ".\backups\postgres",
    [int]$RetentionDays = 14,
    [string]$DbName = $env:POSTGRES_DB,
    [string]$DbUser = $env:POSTGRES_USER,
    [string]$DbHost = $env:POSTGRES_HOST,
    [string]$DbPort = $env:POSTGRES_PORT
)

if (-not $DbName) { $DbName = "praveengroups" }
if (-not $DbUser) { $DbUser = "praveengroups_user" }
if (-not $DbHost) { $DbHost = "localhost" }
if (-not $DbPort) { $DbPort = "5432" }

New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$backupFile = Join-Path $BackupDir "praveengroups_$timestamp.dump"

Write-Host "Backing up PostgreSQL database '$DbName' to $backupFile ..."
pg_dump -h $DbHost -p $DbPort -U $DbUser -d $DbName -F c -f $backupFile
if ($LASTEXITCODE -ne 0) {
    Write-Error "pg_dump failed with exit code $LASTEXITCODE"
    exit $LASTEXITCODE
}

$cutoff = (Get-Date).AddDays(-$RetentionDays)
Get-ChildItem -Path $BackupDir -Filter "praveengroups_*.dump" |
    Where-Object { $_.LastWriteTime -lt $cutoff } |
    Remove-Item -Force

Write-Host "Backup complete and backups older than $RetentionDays days pruned."
