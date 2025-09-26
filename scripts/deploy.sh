#!/bin/bash

# Planooo Production Deployment Script
# This script automates the deployment process for production

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="planooo"
COMPOSE_FILE="docker-compose.prod.yml"
BACKUP_DIR="./backups"
LOG_FILE="./deploy.log"

# Functions
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1" | tee -a "$LOG_FILE"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1" | tee -a "$LOG_FILE"
    exit 1
}

# Check if running as root
check_root() {
    if [[ $EUID -eq 0 ]]; then
        error "This script should not be run as root for security reasons"
    fi
}

# Check prerequisites
check_prerequisites() {
    log "Checking prerequisites..."
    
    if ! command -v docker &> /dev/null; then
        error "Docker is not installed or not in PATH"
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        error "Docker Compose is not installed or not in PATH"
    fi
    
    if [ ! -f "$COMPOSE_FILE" ]; then
        error "Production compose file not found: $COMPOSE_FILE"
    fi
    
    if [ ! -f ".env" ]; then
        warning "Environment file not found. Please create .env from env.example"
        if [ -f "env.example" ]; then
            cp env.example .env
            warning "Created .env from env.example. Please update the values."
        fi
    fi
    
    success "Prerequisites check completed"
}

# Create backup
create_backup() {
    log "Creating backup..."
    
    mkdir -p "$BACKUP_DIR"
    BACKUP_FILE="$BACKUP_DIR/backup-$(date +%Y%m%d-%H%M%S).tar.gz"
    
    # Backup database
    if docker-compose -f "$COMPOSE_FILE" ps mysql | grep -q "Up"; then
        log "Backing up database..."
        docker-compose -f "$COMPOSE_FILE" exec -T mysql mysqldump -u wordpress -p"${MYSQL_PASSWORD:-wordpress_password}" wordpress > "$BACKUP_DIR/db-backup-$(date +%Y%m%d-%H%M%S).sql"
    fi
    
    # Backup volumes
    if [ -d "volumes" ]; then
        log "Backing up volumes..."
        tar -czf "$BACKUP_FILE" volumes/
    fi
    
    success "Backup created: $BACKUP_FILE"
}

# Pull latest images
pull_images() {
    log "Pulling latest images..."
    docker-compose -f "$COMPOSE_FILE" pull
    success "Images pulled successfully"
}

# Build custom images
build_images() {
    log "Building custom images..."
    docker-compose -f "$COMPOSE_FILE" build --no-cache
    success "Images built successfully"
}

# Deploy services
deploy_services() {
    log "Deploying services..."
    
    # Stop existing services
    docker-compose -f "$COMPOSE_FILE" down
    
    # Start services
    docker-compose -f "$COMPOSE_FILE" up -d
    
    # Wait for services to be healthy
    log "Waiting for services to be healthy..."
    sleep 30
    
    # Check service health
    check_services_health
    
    success "Services deployed successfully"
}

# Check services health
check_services_health() {
    log "Checking services health..."
    
    services=("react-app" "wordpress" "mysql" "nginx-proxy")
    
    for service in "${services[@]}"; do
        if docker-compose -f "$COMPOSE_FILE" ps "$service" | grep -q "Up"; then
            success "$service is running"
        else
            error "$service is not running"
        fi
    done
}

# Run post-deployment tasks
post_deployment() {
    log "Running post-deployment tasks..."
    
    # Clear WordPress cache
    if docker-compose -f "$COMPOSE_FILE" ps wordpress | grep -q "Up"; then
        log "Clearing WordPress cache..."
        docker-compose -f "$COMPOSE_FILE" exec wordpress wp cache flush || warning "Could not clear WordPress cache"
    fi
    
    # Update WordPress database
    if docker-compose -f "$COMPOSE_FILE" ps wordpress | grep -q "Up"; then
        log "Updating WordPress database..."
        docker-compose -f "$COMPOSE_FILE" exec wordpress wp core update-db || warning "Could not update WordPress database"
    fi
    
    success "Post-deployment tasks completed"
}

# Cleanup old images
cleanup() {
    log "Cleaning up old images..."
    docker image prune -f
    docker volume prune -f
    success "Cleanup completed"
}

# Show deployment status
show_status() {
    log "Deployment Status:"
    echo "=================="
    docker-compose -f "$COMPOSE_FILE" ps
    echo ""
    echo "Service URLs:"
    echo "- Main Site: http://localhost"
    echo "- Blog: http://localhost/blog"
    echo "- Monitoring: http://localhost:3001 (if enabled)"
}

# Main deployment function
main() {
    log "Starting Planooo production deployment..."
    
    check_root
    check_prerequisites
    create_backup
    pull_images
    build_images
    deploy_services
    post_deployment
    cleanup
    show_status
    
    success "Deployment completed successfully!"
    log "Check the logs with: docker-compose -f $COMPOSE_FILE logs -f"
}

# Handle script arguments
case "${1:-}" in
    "backup")
        check_prerequisites
        create_backup
        ;;
    "health")
        check_services_health
        ;;
    "status")
        show_status
        ;;
    "cleanup")
        cleanup
        ;;
    "help"|"-h"|"--help")
        echo "Usage: $0 [command]"
        echo ""
        echo "Commands:"
        echo "  (no args)  Full deployment"
        echo "  backup     Create backup only"
        echo "  health     Check services health"
        echo "  status     Show deployment status"
        echo "  cleanup    Clean up old images"
        echo "  help       Show this help"
        ;;
    *)
        main
        ;;
esac
