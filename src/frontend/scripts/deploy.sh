#!/usr/bin/env bash
set -e

# Deploy script with step-specific failure output and retry support
# This script runs deployment as explicit steps with clear logging

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$(dirname "$SCRIPT_DIR")"
STATE_FILE="$FRONTEND_DIR/.deploy-state"

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print step headers
print_step() {
    echo ""
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}STEP: $1${NC}"
    echo -e "${BLUE}========================================${NC}"
    echo ""
}

# Function to print success
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

# Function to print error
print_error() {
    echo -e "${RED}✗ ERROR: $1${NC}"
}

# Function to print warning
print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

# Function to save state
save_state() {
    echo "$1" > "$STATE_FILE"
}

# Function to handle failure
handle_failure() {
    local step=$1
    local exit_code=$2
    
    print_error "Deployment failed at step: $step (exit code: $exit_code)"
    save_state "FAILED:$step"
    
    echo ""
    echo -e "${YELLOW}========================================${NC}"
    echo -e "${YELLOW}RETRY INSTRUCTIONS${NC}"
    echo -e "${YELLOW}========================================${NC}"
    echo ""
    echo "To retry the deployment from the failed step, run:"
    echo -e "${GREEN}  cd frontend && bash scripts/retry-deploy.sh${NC}"
    echo ""
    echo "Or to restart the entire deployment:"
    echo -e "${GREEN}  cd frontend && bash scripts/deploy.sh${NC}"
    echo ""
    
    exit $exit_code
}

# Initialize state
save_state "STARTED"

# Step 1: Generate backend bindings
print_step "1/4 - Generating backend bindings"
if dfx generate backend; then
    print_success "Backend bindings generated successfully"
    save_state "BINDINGS_COMPLETE"
else
    handle_failure "generate-bindings" $?
fi

# Step 2: Build frontend
print_step "2/4 - Building frontend application"
cd "$FRONTEND_DIR"
if npm run build:skip-bindings; then
    print_success "Frontend build completed successfully"
    save_state "BUILD_COMPLETE"
else
    handle_failure "build-frontend" $?
fi

# Step 3: Deploy backend canister (if needed)
print_step "3/4 - Deploying backend canister"
cd "$FRONTEND_DIR/.."
if dfx deploy backend; then
    print_success "Backend canister deployed successfully"
    save_state "BACKEND_DEPLOYED"
else
    handle_failure "deploy-backend" $?
fi

# Step 4: Deploy frontend assets
print_step "4/4 - Deploying frontend assets"
if dfx deploy frontend; then
    print_success "Frontend assets deployed successfully"
    save_state "COMPLETE"
else
    handle_failure "deploy-frontend-assets" $?
fi

# Success
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}DEPLOYMENT SUCCESSFUL${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
print_success "All deployment steps completed successfully"

# Clean up state file on success
rm -f "$STATE_FILE"

exit 0
