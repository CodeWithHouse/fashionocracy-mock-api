# Quick Start Guide
## Fashionocracy × Ninja Van Mock API for Zendesk AI Agent

This guide will get you up and running in **15 minutes**.

---

## 🎯 What You're Building

An automated order tracking system where:
1. Customer asks "Where is my order?" via Zendesk messaging widget
2. Zendesk AI Agent asks for order ID
3. Agent calls your mock API (this project)
4. Agent displays Ninja Van shipping status
5. Customer gets instant answer — **no human agent needed**

---

## 📋 Prerequisites

- ✅ Node.js installed (v18+ recommended)
- ✅ Netlify account (free tier works)
- ✅ Zendesk account with AI Agent access
- ✅ 15 minutes of time

---

## 🚀 Setup (5 minutes)

### Step 1: Navigate to Project

```bash
cd /Users/house/Developer/fashionocracy-mock-api
```

### Step 2: Install Dependencies

Dependencies are already installed! If you need to reinstall:

```bash
npm install
```

### Step 3: Install Netlify CLI (if not already installed)

```bash
npm install -g netlify-cli
```

### Step 4: Login to Netlify

```bash
netlify login
```

This opens your browser to authorize the CLI.

---

## 🌐 Deploy (5 minutes)

### Step 1: Initialize Netlify Site

```bash
netlify init
```

Follow prompts:
- Choose: **Create & configure a new site**
- Select your team
- Site name: `fashionocracy-mock-api` (or leave blank for random name)
- Build command: Leave blank
- Deploy directory: `.`
- Functions folder: `netlify/functions`

### Step 2: Deploy to Production

```bash
netlify deploy --prod
```

**Save your Website URL!** It will look like:
```
https://fashionocracy-mock-api.netlify.app
```

### Step 3: Test the API

Replace `YOUR-SITE` with your actual Netlify site name:

```bash
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00142"
```

You should see JSON response with order data. If it works, you're ready for Zendesk!

---

## 🤖 Zendesk Integration (5 minutes)

### Step 1: Create Zendesk Connection

1. Go to **Zendesk Admin Center**
2. Navigate to **Apps and integrations** → **Connections** → **Connections**
3. Click **Create connection**
4. Select **API key** type
5. Configure:
   - **Connection name**: `fashionocracy_ninjavan_api`
   - **Header name**: `x-api-key`
   - **Value**: `fash-demo-2025-nv-key`
   - **Allowed domain**: `YOUR-SITE.netlify.app` (replace with your actual domain)
6. Click **Save**

### Step 2: Configure AI Agent

#### Option A: Legacy Bot Builder

1. Create custom ticket field: **Order ID** (text field)
2. Create AI agent answer: "Track my order"
3. Add **Ask for details** step → collect Order ID
4. Add **Make API call** step:
   - URL: `https://YOUR-SITE.netlify.app/api/order-lookup?order_id={{order_id}}`
   - Auth: Select `fashionocracy_ninjavan_api` connection
5. Save response variables
6. Add success message with tracking info
7. Publish

#### Option B: Advanced (Integration Builder)

1. Create Integration: `Fashionocracy Order Lookup`
2. Add parameter: `order_id` (string)
3. Configure API request with URL and headers
4. Map response variables
5. Build dialogue flow
6. Link to `order_tracking` intent
7. Publish

**For detailed step-by-step instructions, see `ZENDESK_INTEGRATION_GUIDE.md`**

---

## 🧪 Test End-to-End

1. Open your website with Zendesk messaging widget
2. Start a conversation
3. Say: **"Where is my order?"**
4. Provide test order ID: **FASH-2025-00142**
5. Verify AI agent returns:
   - Order status: "On Vehicle for Delivery"
   - Current location: Woodlands Delivery Hub, Singapore
   - Estimated delivery date
   - Ninja Van tracking link

✅ **If this works, congratulations! Your automated order tracking is live!**

---

## 📊 Available Test Orders

| Order ID | Customer | Status | Use For |
|----------|----------|--------|---------|
| FASH-2025-00142 | Sarah Chen | On Vehicle for Delivery | Real-time delivery |
| FASH-2025-00175 | Aisha Rahman | Arrived at Sorting Hub | Mid-journey tracking |
| FASH-2025-00201 | Miguel Santos | Pending Pickup | Early-stage tracking |
| FASH-2025-00098 | Sarah Chen | Completed | Delivered order |
| FASH-9999-99999 | N/A | Error (404) | Error handling |

---

## 📚 Documentation

- **README.md** - Complete API documentation
- **ZENDESK_INTEGRATION_GUIDE.md** - Detailed Zendesk setup
- **DEPLOYMENT_STEPS.md** - Deployment troubleshooting
- **This file (QUICK_START.md)** - You are here!

---

## 🎯 Success Metrics

Once live, track these KPIs:
- **Ticket Deflection Rate**: Target 80%+
- **Average Response Time**: < 5 seconds
- **Customer Satisfaction**: 4.5/5+
- **API Success Rate**: 99%+

---

## 🆘 Need Help?

### Common Issues

**Issue**: Can't find Netlify site URL
**Solution**: Run `netlify open` or check Netlify dashboard

**Issue**: API returns 401 Unauthorized
**Solution**: Check API key matches exactly: `fash-demo-2025-nv-key`

**Issue**: Zendesk AI agent doesn't trigger
**Solution**: Check training phrases include "where is my order"

**Issue**: Variables not displaying
**Solution**: Verify variables are saved in Make API Call step

### Get Support

- Check function logs: `netlify functions:log`
- View Netlify dashboard: https://app.netlify.com
- Review Zendesk AI agent logs in Admin Center
- Consult detailed guides in this repo

---

## 🚀 Next Steps

Once your automated order tracking is working:

1. **Monitor Performance**
   - Track resolution rates
   - Review conversation logs
   - Optimize training phrases

2. **Expand Capabilities**
   - Add return/exchange flow
   - Enable orders by email lookup
   - Integrate proactive notifications

3. **Go to Production**
   - Replace mock API with real Ninja Van API
   - Add rate limiting and monitoring
   - Implement error alerts

---

## 🎉 You're Done!

You've successfully built an AI-powered order tracking system that:
- ✅ Responds instantly to customer inquiries
- ✅ Provides accurate Ninja Van shipping information
- ✅ Works 24/7 without human intervention
- ✅ Reduces support tickets by 80%+

**Welcome to the future of customer support automation!** 🤖📦
