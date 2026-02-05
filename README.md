# Fashionocracy × Ninja Van Mock API

Mock API for Fashionocracy Zendesk AI Agent Demo — simulates Ninja Van order tracking for automated customer support.

## 🎯 Purpose

This mock API enables a **Zendesk AI Agent** to automatically answer "Where is my order?" inquiries by:
1. Receiving order ID from customer via Zendesk messaging widget
2. Looking up mock order data with Ninja Van shipping status
3. Returning tracking information to AI Agent
4. AI Agent displays status to customer — **fully automated, 24/7**

## 🏗️ Architecture

```
Customer (Zendesk Widget)
    ↓
Zendesk AI Agent
    ↓
Make API Call step
    ↓
Netlify Function (this mock API)
    ↓
Returns mock order data
    ↓
AI Agent displays status to customer
```

## 🚀 Deployment

### Prerequisites
- Node.js 18+ installed
- Netlify account
- Netlify CLI: `npm install -g netlify-cli`

### Setup

```bash
# Install dependencies
npm install

# Login to Netlify
netlify login

# Initialize site (links to Netlify)
netlify init
# Choose: Create & configure a new site
# Site name: fashionocracy-mock-api

# Test locally
netlify dev
# API available at: http://localhost:8888/api/

# Deploy to production
netlify deploy --prod
```

## 📡 API Endpoints

### Authentication
All endpoints require API key authentication:
- Header: `x-api-key: fash-demo-2025-nv-key`

### 1. Order Lookup
**GET** `/api/order-lookup`

Retrieve order details and Ninja Van tracking status.

**Query Parameters:**
- `order_id` (string) - Fashionocracy order ID (e.g., `FASH-2025-00142`)
- OR `tracking_id` (string) - Ninja Van tracking ID (e.g., `NVSGSH000142587`)

**Example Request:**
```bash
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://fashionocracy-mock-api.netlify.app/api/order-lookup?order_id=FASH-2025-00142"
```

**Example Response:**
```json
{
  "success": true,
  "order": {
    "order_id": "FASH-2025-00142",
    "customer_name": "Sarah Chen",
    "order_date": "2025-01-28T14:30:00+08:00",
    "order_status": "shipped",
    "total_amount": 189.90,
    "currency": "SGD",
    "items": [
      {
        "name": "Vintage Floral Midi Dress",
        "quantity": 1,
        "price": 129.90
      }
    ],
    "shipping": {
      "carrier": "Ninja Van",
      "tracking_id": "NVSGSH000142587",
      "tracking_url": "https://www.ninjavan.co/en-sg/tracking?id=NVSGSH000142587",
      "status": "On Vehicle for Delivery",
      "status_description": "Your parcel is out for delivery with a Ninja Van driver. Expected delivery today.",
      "estimated_delivery": "2025-02-06",
      "last_update": "2025-02-06T08:15:00+08:00",
      "current_location": "Woodlands Delivery Hub, Singapore"
    },
    "return_eligible": true
  }
}
```

### 2. Order Tracking (Detailed)
**GET** `/api/order-tracking`

Get detailed Ninja Van tracking history with all events.

**Query Parameters:**
- `order_id` OR `tracking_id` (same as order-lookup)

**Example Request:**
```bash
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://fashionocracy-mock-api.netlify.app/api/order-tracking?tracking_id=NVSGSH000142587"
```

**Example Response:**
```json
{
  "success": true,
  "tracking": {
    "carrier": "Ninja Van",
    "tracking_id": "NVSGSH000142587",
    "tracking_url": "https://www.ninjavan.co/en-sg/tracking?id=NVSGSH000142587",
    "current_status": "On Vehicle for Delivery",
    "status_description": "Your parcel is out for delivery...",
    "estimated_delivery": "2025-02-06",
    "current_location": "Woodlands Delivery Hub, Singapore",
    "last_update": "2025-02-06T08:15:00+08:00",
    "events": [
      {
        "timestamp": "2025-02-06T08:15:00+08:00",
        "status": "On Vehicle for Delivery",
        "description": "Parcel loaded onto delivery vehicle",
        "location": "Woodlands Delivery Hub"
      },
      {
        "timestamp": "2025-02-05T22:30:00+08:00",
        "status": "Arrived at Origin Hub",
        "description": "Parcel arrived at Ninja Van origin hub",
        "location": "Ninja Van Singapore Hub"
      }
    ]
  }
}
```

### 3. Orders by Email
**GET** `/api/orders-by-email`

List all orders for a customer email.

**Query Parameters:**
- `email` (string) - Customer email address

**Example Request:**
```bash
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://fashionocracy-mock-api.netlify.app/api/orders-by-email?email=sarah.chen@email.com"
```

**Example Response:**
```json
{
  "success": true,
  "customer_email": "sarah.chen@email.com",
  "customer_name": "Sarah Chen",
  "total_orders": 2,
  "orders": [
    {
      "order_id": "FASH-2025-00142",
      "order_date": "2025-01-28T14:30:00+08:00",
      "order_status": "shipped",
      "total_amount": 189.90,
      "currency": "SGD",
      "item_count": 3,
      "items_summary": "Vintage Floral Midi Dress, Retro Pearl Earrings Set, Canvas Tote - Art Deco Print",
      "shipping_status": "On Vehicle for Delivery",
      "tracking_id": "NVSGSH000142587",
      "estimated_delivery": "2025-02-06"
    }
  ]
}
```

## 🧪 Test Data

### Available Orders

| Order ID | Customer | Status | Ninja Van Status |
|----------|----------|--------|------------------|
| FASH-2025-00142 | sarah.chen@email.com | shipped | On Vehicle for Delivery |
| FASH-2025-00098 | sarah.chen@email.com | delivered | Completed |
| FASH-2025-00201 | miguel.santos@email.com | processing | Pending Pickup |
| FASH-2025-00175 | aisha.rahman@email.com | shipped | Arrived at Sorting Hub |
| FASH-2025-00210 | jenny.lim@email.com | shipped | En Route to Sorting Hub |

### Ninja Van Status Taxonomy

The mock data follows Ninja Van's actual tracking statuses:
1. **Pending Pickup** - Waiting for Ninja Van to collect
2. **En Route to Sorting Hub** - Picked up, heading to sorting centre
3. **Arrived at Sorting Hub** - At sorting facility
4. **Arrived at Origin Hub** - At main distribution hub
5. **On Vehicle for Delivery** - Out for delivery with driver
6. **Completed** - Successfully delivered

## 🔗 Zendesk Integration

### Step 1: Create Zendesk Connection

1. Go to **Admin Center** → **Apps and integrations** → **Connections**
2. Click **Create connection**
3. Select **API key** authentication
4. Configure:
   - **Connection name**: `fashionocracy_ninjavan_api`
   - **Header name**: `x-api-key`
   - **Value**: `fash-demo-2025-nv-key`
   - **Allowed domain**: `fashionocracy-mock-api.netlify.app`

### Step 2: Configure AI Agent

#### Option A: Legacy Bot Builder (Make API Call)

1. Create custom ticket field: **Order ID** (text field)
2. Create AI agent answer: "Track my order"
3. Add **Ask for details** step → collect Order ID
4. Add **Make API call** step:
   - URL: `https://fashionocracy-mock-api.netlify.app/api/order-lookup?order_id={{order_id}}`
   - Authentication: Select `fashionocracy_ninjavan_api` connection
5. Save response variables:
   - `order.shipping.status` → `shipping_status`
   - `order.shipping.status_description` → `status_description`
   - `order.shipping.estimated_delivery` → `estimated_delivery`
   - `order.shipping.tracking_url` → `tracking_url`
6. Add success message displaying the variables
7. Publish AI agent

#### Option B: Advanced (Integration Builder)

1. Go to **API Integrations** → **Add Integration**
2. Name: `Fashionocracy Order Lookup`
3. Add parameter: `order_id` (string, required)
4. Configure request:
   - Method: GET
   - URL: `https://fashionocracy-mock-api.netlify.app/api/order-lookup?order_id={{order_id}}`
   - Header: `x-api-key: fash-demo-2025-nv-key`
5. Map response variables
6. Create dialogue flow in Dialogue Builder
7. Link to intent: `order_tracking`
8. Publish

## 🎬 Demo Scenarios

### Scenario 1: Out for Delivery
- Customer: Sarah Chen
- Order: `FASH-2025-00142`
- Status: "On Vehicle for Delivery"
- Use case: Show real-time tracking during delivery

### Scenario 2: In Transit
- Customer: Aisha Rahman
- Order: `FASH-2025-00175`
- Status: "Arrived at Sorting Hub"
- Use case: Show mid-journey tracking

### Scenario 3: Pending Pickup
- Customer: Miguel Santos
- Order: `FASH-2025-00201`
- Status: "Pending Pickup"
- Use case: Show early-stage order tracking

### Scenario 4: Delivered
- Customer: Sarah Chen
- Order: `FASH-2025-00098`
- Status: "Completed"
- Use case: Show completed delivery

### Scenario 5: Invalid Order
- Order: `FASH-9999-99999`
- Expected: 404 error
- Use case: Show error handling and agent handoff

## 🛠️ Development

### Project Structure
```
fashionocracy-mock-api/
├── netlify/
│   └── functions/
│       ├── mock-data.mts        # Order database
│       ├── order-lookup.mts      # Lookup by order ID
│       ├── order-tracking.mts    # Detailed tracking
│       └── orders-by-email.mts   # List customer orders
├── netlify.toml                  # Netlify config
├── _redirects                    # URL rewrites
├── package.json
└── README.md
```

### Local Development

```bash
# Start local dev server
netlify dev

# Test endpoints
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "http://localhost:8888/api/order-lookup?order_id=FASH-2025-00142"
```

### Adding More Orders

Edit `netlify/functions/mock-data.mts` and add to the `MOCK_ORDERS` array:

```typescript
{
  order_id: "FASH-2025-00XXX",
  customer_email: "customer@email.com",
  customer_name: "Customer Name",
  // ... rest of order data
}
```

## 📊 Metrics & Impact

### Expected Results
- **80%+ ticket deflection** for "Where is my order?" inquiries
- **24/7 automated support** with no additional headcount
- **Sub-5-second response time** to tracking inquiries
- **Consistent, accurate information** from Ninja Van API

### Business Value
- Reduces support tickets by ~2,000/month
- Saves ~4 FTE (full-time equivalent) support agents
- Improves customer satisfaction with instant answers
- Allows human agents to focus on complex issues

## 🔒 Security Notes

### Demo vs Production

| Aspect | Demo (Current) | Production (Recommended) |
|--------|----------------|--------------------------|
| Authentication | Static API key | OAuth2 with Ninja Van |
| Rate Limiting | None | Implement rate limiting |
| Logging | Console only | Structured logging service |
| Monitoring | None | APM + alerts |
| Error Handling | Basic | Comprehensive + retries |

### Production Checklist
- [ ] Replace static API key with OAuth2
- [ ] Add rate limiting (e.g., 100 requests/minute)
- [ ] Implement structured logging (DataDog, New Relic)
- [ ] Set up monitoring and alerts
- [ ] Add request validation and sanitization
- [ ] Implement retry logic with exponential backoff
- [ ] Add caching layer (Redis) for frequently queried orders
- [ ] Set up CI/CD pipeline
- [ ] Add unit and integration tests

## 🚀 Going to Production

### Connecting to Real Ninja Van API

Replace the mock API with actual Ninja Van integration:

1. **Register for Ninja Van API credentials**
   - Get client_id and client_secret from Ninja Van

2. **Implement OAuth2 authentication**
   ```typescript
   POST https://api.ninjavan.co/{country}/2.0/oauth/access_token
   ```

3. **Update endpoint URL**
   ```typescript
   GET https://api.ninjavan.co/{country}/3.0/orders/tracking/{tracking_id}
   ```

4. **Update Zendesk connection**
   - Change to Bearer Token authentication
   - Use real access token

5. **Add webhook listener** (optional)
   - Receive proactive updates from Ninja Van
   - Push notifications to customers via Zendesk

## 📚 Resources

- [Zendesk AI Agents Documentation](https://developer.zendesk.com/documentation/zendesk-ai/)
- [Zendesk Connections](https://developer.zendesk.com/documentation/zendesk-ai/connections/)
- [Netlify Functions](https://docs.netlify.com/functions/overview/)
- [Ninja Van API Documentation](https://api-docs.ninjavan.co/)

## 🆘 Support

For issues or questions:
- Check API logs in Netlify dashboard
- Test endpoints with cURL or Postman
- Review Zendesk AI agent logs
- Verify API key in Zendesk connection

## 📝 License

MIT License - For demo purposes only
