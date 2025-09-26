@echo off
REM Planooo Production Deployment Script for Windows
REM This script automates the deployment process for production

setlocal enabledelayedexpansion

REM Configuration
set PROJECT_NAME=planooo
set COMPOSE_FILE=docker-compose.prod.yml
set BACKUP_DIR=.\backups
set LOG_FILE=.\deploy.log

REM Colors (Windows doesn't support colors in batch, but we can use echo)
set SUCCESS=[SUCCESS]
set WARNING=[WARNING]
set ERROR=[ERROR]
set INFO=[INFO]

REM Functions
:log
echo [%date% %time%] %~1 | tee -a "%LOG_FILE%"
goto :eof

:success
echo %SUCCESS% %~1 | tee -a "%LOG_FILE%"
goto :eof

:warning
echo %WARNING% %~1 | tee -a "%LOG_FILE%"
goto :eof

:error
echo %ERROR% %~1 | tee -a "%LOG_FILE%"
exit /b 1

REM Check prerequisites
:check_prerequisites
call :log "Checking prerequisites..."

docker --version >nul 2>&1
if errorlevel 1 (
    call :error "Docker is not installed or not in PATH"
)

docker-compose --version >nul 2>&1
if errorlevel 1 (
    call :error "Docker Compose is not installed or not in PATH"
)

if not exist "%COMPOSE_FILE%" (
    call :error "Production compose file not found: %COMPOSE_FILE%"
)

if not exist ".env" (
    call :warning "Environment file not found. Please create .env from env.example"
    if exist "env.example" (
        copy env.example .env >nul
        call :warning "Created .env from env.example. Please update the values."
    )
)

call :success "Prerequisites check completed"
goto :eof

REM Create backup
:create_backup
call :log "Creating backup..."

if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"
set BACKUP_FILE=%BACKUP_DIR%\backup-%date:~-4,4%%date:~-10,2%%date:~-7,2%-%time:~0,2%%time:~3,2%%time:~6,2%.tar.gz

REM Backup database
docker-compose -f "%COMPOSE_FILE%" ps mysql | findstr "Up" >nul
if not errorlevel 1 (
    call :log "Backing up database..."
    docker-compose -f "%COMPOSE_FILE%" exec -T mysql mysqldump -u wordpress -p"wordpress_password" wordpress > "%BACKUP_DIR%\db-backup-%date:~-4,4%%date:~-10,2%%date:~-7,2%-%time:~0,2%%time:~3,2%%time:~6,2%.sql"
)

REM Backup volumes
if exist "volumes" (
    call :log "Backing up volumes..."
    tar -czf "%BACKUP_FILE%" volumes/
)

call :success "Backup created: %BACKUP_FILE%"
goto :eof

REM Pull latest images
:pull_images
call :log "Pulling latest images..."
docker-compose -f "%COMPOSE_FILE%" pull
call :success "Images pulled successfully"
goto :eof

REM Build custom images
:build_images
call :log "Building custom images..."
docker-compose -f "%COMPOSE_FILE%" build --no-cache
call :success "Images built successfully"
goto :eof

REM Deploy services
:deploy_services
call :log "Deploying services..."

REM Stop existing services
docker-compose -f "%COMPOSE_FILE%" down

REM Start services
docker-compose -f "%COMPOSE_FILE%" up -d

REM Wait for services to be healthy
call :log "Waiting for services to be healthy..."
timeout /t 30 /nobreak >nul

REM Check service health
call :check_services_health

call :success "Services deployed successfully"
goto :eof

REM Check services health
:check_services_health
call :log "Checking services health..."

docker-compose -f "%COMPOSE_FILE%" ps react-app | findstr "Up" >nul
if not errorlevel 1 (
    call :success "react-app is running"
) else (
    call :error "react-app is not running"
)

docker-compose -f "%COMPOSE_FILE%" ps wordpress | findstr "Up" >nul
if not errorlevel 1 (
    call :success "wordpress is running"
) else (
    call :error "wordpress is not running"
)

docker-compose -f "%COMPOSE_FILE%" ps mysql | findstr "Up" >nul
if not errorlevel 1 (
    call :success "mysql is running"
) else (
    call :error "mysql is not running"
)

docker-compose -f "%COMPOSE_FILE%" ps nginx-proxy | findstr "Up" >nul
if not errorlevel 1 (
    call :success "nginx-proxy is running"
) else (
    call :error "nginx-proxy is not running"
)
goto :eof

REM Run post-deployment tasks
:post_deployment
call :log "Running post-deployment tasks..."

REM Clear WordPress cache
docker-compose -f "%COMPOSE_FILE%" ps wordpress | findstr "Up" >nul
if not errorlevel 1 (
    call :log "Clearing WordPress cache..."
    docker-compose -f "%COMPOSE_FILE%" exec wordpress wp cache flush || call :warning "Could not clear WordPress cache"
)

REM Update WordPress database
docker-compose -f "%COMPOSE_FILE%" ps wordpress | findstr "Up" >nul
if not errorlevel 1 (
    call :log "Updating WordPress database..."
    docker-compose -f "%COMPOSE_FILE%" exec wordpress wp core update-db || call :warning "Could not update WordPress database"
)

call :success "Post-deployment tasks completed"
goto :eof

REM Cleanup old images
:cleanup
call :log "Cleaning up old images..."
docker image prune -f
docker volume prune -f
call :success "Cleanup completed"
goto :eof

REM Show deployment status
:show_status
call :log "Deployment Status:"
echo ==================
docker-compose -f "%COMPOSE_FILE%" ps
echo.
echo Service URLs:
echo - Main Site: http://localhost
echo - Blog: http://localhost/blog
echo - Monitoring: http://localhost:3001 (if enabled)
goto :eof

REM Main deployment function
:main
call :log "Starting Planooo production deployment..."

call :check_prerequisites
call :create_backup
call :pull_images
call :build_images
call :deploy_services
call :post_deployment
call :cleanup
call :show_status

call :success "Deployment completed successfully!"
call :log "Check the logs with: docker-compose -f %COMPOSE_FILE% logs -f"
goto :eof

REM Handle script arguments
if "%1"=="backup" (
    call :check_prerequisites
    call :create_backup
    goto :eof
)

if "%1"=="health" (
    call :check_services_health
    goto :eof
)

if "%1"=="status" (
    call :show_status
    goto :eof
)

if "%1"=="cleanup" (
    call :cleanup
    goto :eof
)

if "%1"=="help" (
    echo Usage: %0 [command]
    echo.
    echo Commands:
    echo   (no args)  Full deployment
    echo   backup     Create backup only
    echo   health     Check services health
    echo   status     Show deployment status
    echo   cleanup    Clean up old images
    echo   help       Show this help
    goto :eof
)

if "%1"=="-h" (
    goto help
)

if "%1"=="--help" (
    goto help
)

REM Default: run main deployment
call :main
