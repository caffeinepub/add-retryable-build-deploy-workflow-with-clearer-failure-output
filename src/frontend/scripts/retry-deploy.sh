#!/usr/bin/env bash
set -e

# Retry deployment script
# Re-runs deployment from the last failed step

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

# Function to print info
print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

# Function to save state
save_state() {
    echo "$1" > "$STATE_FILE"
}

# Function to handle failure
handle_failure() {
    local step=$1
    local exit_code=$2
    
    print_error "Retry failed at step: $step (exit code: $exit_code)"
    save_state "FAILED:$step"
    
    echo ""
    echo "You can try running the retry script again:"
    echo -e "${GREEN}  bash scripts/retry-deploy.sh${NC}"
    echo ""
    
    exit $exit_code
}

# Check if state file exists
if [ ! -f "$STATE_FILE" ]; then
    print_error "No deployment state found. Nothing to retry."
    echo ""
    echo "To start a new deployment, run:"
    echo -e "${GREEN}  bash scripts/deploy.sh${NC}"
    echo ""
    exit 1
fi

# Read last state
LAST_STATE=$(cat "$STATE_FILE")

echo ""
echo -e "${YELLOW}========================================${NC}"
echo -e "${YELLOW}RETRY DEPLOYMENT${NC}"
echo -e "${YELLOW}========================================${NC}"
echo ""
print_info "Last deployment state: $LAST_STATE"
echo ""

# Determine which step to retry from
case "$LAST_STATE" in
    "STARTED"|"FAILED:generate-bindings")
        print_info "Retrying from: Generate backend bindings"
        
        print_step "1/4 - Generating backend bindings"
        if dfx generate backend; then
            print_success "Backend bindings generated successfully"
            save_state "BINDINGS_COMPLETE"
        else
            handle_failure "generate-bindings" $?
        fi
        ;&  # Fall through to next step
        
    "BINDINGS_COMPLETE"|"FAILED:build-frontend")
        if [ "$LAST_STATE" = "BINDINGS_COMPLETE" ] || [ "$LAST_STATE" = "FAILED:build-frontend" ]; then
            print_info "Retrying from: Build frontend"
        fi
        
        print_step "2/4 - Building frontend application"
        cd "$FRONTEND_DIR"
        if npm run build:skip-bindings; then
            print_success "Frontend build completed successfully"
            save_state "BUILD_COMPLETE"
        else
            handle_failure "build-frontend" $?
        fi
        ;&  # Fall through to next step
        
    "BUILD_COMPLETE"|"FAILED:deploy-backend")
        if [ "$LAST_STATE" = "BUILD_COMPLETE" ] || [ "$LAST_STATE" = "FAILED:deploy-backend" ]; then
            print_info "Retrying from: Deploy backend canister"
        fi
        
        print_step "3/4 - Deploying backend canister"
        cd "$FRONTEND_DIR/.."
        if dfx deploy backend; then
            print_success "Backend canister deployed successfully"
            save_state "BACKEND_DEPLOYED"
        else
            handle_failure "deploy-backend" $?
        fi
        ;&  # Fall through to next step
        
    "BACKEND_DEPLOYED"|"FAILED:deploy-frontend-assets")
        if [ "$LAST_STATE" = "BACKEND_DEPLOYED" ] || [ "$LAST_STATE" = "FAILED:deploy-frontend-assets" ]; then
            print_info "Retrying from: Deploy frontend assets"
        fi
        
        print_step "4/4 - Deploying frontend assets"
        cd "$FRONTEND_DIR/.."
        if dfx deploy frontend; then
            print_success "Frontend assets deployed successfully"
            save_state "COMPLETE"
        else
            handle_failure "deploy-frontend-assets" $?
        fi
        ;;
        
    "COMPLETE")
        print_success "Deployment already completed successfully"
        echo ""
        echo "Nothing to retry. To redeploy, run:"
        echo -e "${GREEN}  bash scripts/deploy.sh${NC}"
        echo ""
        rm -f "$STATE_FILE"
        exit 0
        ;;
        
    *)
        print_error "Unknown deployment state: $LAST_STATE"
        echo ""
        echo "To start a fresh deployment, run:"
        echo -e "${GREEN}  bash scripts/deploy.sh${NC}"
        echo ""
        exit 1
        ;;
esac

# Success
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}RETRY SUCCESSFUL${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
print_success "All remaining deployment steps completed successfully"

# Clean up state file on success
rm -f "$STATE_FILE"

exit 0
