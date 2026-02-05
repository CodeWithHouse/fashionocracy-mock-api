#!/bin/bash

# =============================================================================
# Fashionocracy Mock API Test Script
# =============================================================================
# This script tests all API endpoints to verify they're working correctly.
# Usage: 
#   ./test-api.sh http://localhost:8888           (for local testing)
#   ./test-api.sh https://YOUR-SITE.netlify.app   (for production testing)
# =============================================================================

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# API Configuration
BASE_URL="${1:-http://localhost:8888}"
API_KEY="fash-demo-2025-nv-key"

echo "========================================="
echo "Fashionocracy Mock API Test Suite"
echo "========================================="
echo "Base URL: $BASE_URL"
echo "API Key: $API_KEY"
echo ""

# Function to test an endpoint
test_endpoint() {
    local test_name="$1"
    local endpoint="$2"
    local expected_status="${3:-200}"
    
    echo "Test: $test_name"
    echo "  URL: $BASE_URL$endpoint"
    
    response=$(curl -s -w "\n%{http_code}" -H "x-api-key: $API_KEY" "$BASE_URL$endpoint")
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)
    
    if [ "$http_code" -eq "$expected_status" ]; then
        echo -e "  ${GREEN}✓ PASS${NC} (HTTP $http_code)"
        if [ "$expected_status" -eq 200 ]; then
            # Pretty print JSON (if jq is available)
            if command -v jq &> /dev/null; then
                echo "$body" | jq -C '.' | head -n 10
                echo "  ..."
            else
                echo "$body" | head -c 200
                echo "..."
            fi
        fi
    else
        echo -e "  ${RED}✗ FAIL${NC} (Expected $expected_status, got $http_code)"
        echo "$body"
    fi
    echo ""
}

# =============================================================================
# Test 1: Order Lookup - Valid Order ID
# =============================================================================
test_endpoint \
    "Order Lookup - Valid Order (Out for Delivery)" \
    "/api/order-lookup?order_id=FASH-2025-00142" \
    200

# =============================================================================
# Test 2: Order Lookup - Valid Tracking ID
# =============================================================================
test_endpoint \
    "Order Lookup - Valid Tracking ID" \
    "/api/order-lookup?tracking_id=NVSGSH000142587" \
    200

# =============================================================================
# Test 3: Order Lookup - Invalid Order ID (should 404)
# =============================================================================
test_endpoint \
    "Order Lookup - Invalid Order ID" \
    "/api/order-lookup?order_id=FASH-9999-99999" \
    404

# =============================================================================
# Test 4: Order Lookup - Missing Parameters (should 400)
# =============================================================================
test_endpoint \
    "Order Lookup - Missing Parameters" \
    "/api/order-lookup" \
    400

# =============================================================================
# Test 5: Order Lookup - Wrong API Key (should 401)
# =============================================================================
echo "Test: Order Lookup - Wrong API Key"
echo "  URL: $BASE_URL/api/order-lookup?order_id=FASH-2025-00142"
response=$(curl -s -w "\n%{http_code}" -H "x-api-key: wrong-key" "$BASE_URL/api/order-lookup?order_id=FASH-2025-00142")
http_code=$(echo "$response" | tail -n1)
if [ "$http_code" -eq 401 ]; then
    echo -e "  ${GREEN}✓ PASS${NC} (HTTP 401 - Unauthorized)"
else
    echo -e "  ${RED}✗ FAIL${NC} (Expected 401, got $http_code)"
fi
echo ""

# =============================================================================
# Test 6: Order Tracking - Valid Order
# =============================================================================
test_endpoint \
    "Order Tracking - Valid Order" \
    "/api/order-tracking?order_id=FASH-2025-00142" \
    200

# =============================================================================
# Test 7: Order Tracking - Valid Tracking ID
# =============================================================================
test_endpoint \
    "Order Tracking - Valid Tracking ID" \
    "/api/order-tracking?tracking_id=NVSGSH000175662" \
    200

# =============================================================================
# Test 8: Orders by Email - Valid Email
# =============================================================================
test_endpoint \
    "Orders by Email - Valid Email (Sarah Chen)" \
    "/api/orders-by-email?email=sarah.chen@email.com" \
    200

# =============================================================================
# Test 9: Orders by Email - Invalid Email (should 404)
# =============================================================================
test_endpoint \
    "Orders by Email - Invalid Email" \
    "/api/orders-by-email?email=nonexistent@email.com" \
    404

# =============================================================================
# Test 10: Orders by Email - Missing Parameter (should 400)
# =============================================================================
test_endpoint \
    "Orders by Email - Missing Email Parameter" \
    "/api/orders-by-email" \
    400

# =============================================================================
# Test All Demo Scenarios
# =============================================================================
echo "========================================="
echo "Testing Demo Scenarios"
echo "========================================="
echo ""

test_endpoint \
    "Demo Scenario 1: Out for Delivery" \
    "/api/order-lookup?order_id=FASH-2025-00142" \
    200

test_endpoint \
    "Demo Scenario 2: In Transit" \
    "/api/order-lookup?order_id=FASH-2025-00175" \
    200

test_endpoint \
    "Demo Scenario 3: Pending Pickup" \
    "/api/order-lookup?order_id=FASH-2025-00201" \
    200

test_endpoint \
    "Demo Scenario 4: Delivered" \
    "/api/order-lookup?order_id=FASH-2025-00098" \
    200

test_endpoint \
    "Demo Scenario 5: Just Shipped" \
    "/api/order-lookup?order_id=FASH-2025-00210" \
    200

# =============================================================================
# Summary
# =============================================================================
echo "========================================="
echo "Test Suite Complete"
echo "========================================="
echo ""
echo "If all tests passed, your API is ready for Zendesk integration!"
echo ""
echo "Next Steps:"
echo "  1. Deploy to Netlify: netlify deploy --prod"
echo "  2. Run this script against production: ./test-api.sh https://YOUR-SITE.netlify.app"
echo "  3. Configure Zendesk Connection (see ZENDESK_INTEGRATION_GUIDE.md)"
echo "  4. Set up AI Agent"
echo "  5. Test end-to-end with messaging widget"
echo ""
