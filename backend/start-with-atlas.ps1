# MongoDB Atlas Connection Script for GuestHub
# This script helps you start the backend with MongoDB Atlas

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "GuestHub Backend - MongoDB Atlas Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB URL is already set
if ($env:MONGO_URL) {
    Write-Host "MONGO_URL is already set: $($env:MONGO_URL)" -ForegroundColor Yellow
    $useExisting = Read-Host "Use existing MONGO_URL? (y/n)"
    if ($useExisting -eq "n" -or $useExisting -eq "N") {
        $env:MONGO_URL = $null
    }
}

# Get MongoDB Atlas Connection String
if (-not $env:MONGO_URL) {
    Write-Host ""
    Write-Host "Enter your MongoDB Atlas connection string:" -ForegroundColor Yellow
    Write-Host "Format: mongodb+srv://<username>:<password>@<cluster>.mongodb.net" -ForegroundColor Gray
    Write-Host "Example: mongodb+srv://admin:password123@cluster0.xxxxx.mongodb.net" -ForegroundColor Gray
    Write-Host ""
    $mongoUrl = Read-Host "MONGO_URL"
    
    if ($mongoUrl) {
        $env:MONGO_URL = $mongoUrl
    } else {
        Write-Host "Error: MONGO_URL is required!" -ForegroundColor Red
        exit 1
    }
}

# Get Database Name
if (-not $env:DB_NAME) {
    $dbName = Read-Host "Database name (default: guesthub_db)"
    if ($dbName) {
        $env:DB_NAME = $dbName
    } else {
        $env:DB_NAME = "guesthub_db"
    }
}

# Generate JWT Secret if not set
if (-not $env:JWT_SECRET) {
    Write-Host ""
    Write-Host "Generating secure JWT secret..." -ForegroundColor Green
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    $bytes = New-Object byte[] 64
    $rng.GetBytes($bytes)
    $env:JWT_SECRET = [Convert]::ToBase64String($bytes)
    Write-Host "JWT_SECRET generated and set" -ForegroundColor Green
} else {
    Write-Host "Using existing JWT_SECRET" -ForegroundColor Yellow
}

# Display configuration
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Configuration:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "MONGO_URL: $($env:MONGO_URL)" -ForegroundColor White
Write-Host "DB_NAME: $($env:DB_NAME)" -ForegroundColor White
Write-Host "JWT_SECRET: $($env:JWT_SECRET.Substring(0, [Math]::Min(20, $env:JWT_SECRET.Length)))..." -ForegroundColor White
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Confirm before starting
$confirm = Read-Host "Start Spring Boot application? (y/n)"
if ($confirm -ne "y" -and $confirm -ne "Y") {
    Write-Host "Cancelled." -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Starting Spring Boot application..." -ForegroundColor Green
Write-Host "Backend will be available at: http://localhost:8001" -ForegroundColor Cyan
Write-Host "Swagger UI: http://localhost:8001/api/swagger-ui.html" -ForegroundColor Cyan
Write-Host ""

# Start Spring Boot
mvn spring-boot:run

