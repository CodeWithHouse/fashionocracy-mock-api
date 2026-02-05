# Deployment Steps
## Deploy Fashionocracy Mock API to Netlify

Follow these steps to deploy your mock API to Netlify.

---

## Step 1: Install Dependencies

```bash
cd /Users/house/Developer/fashionocracy-mock-api
npm install
```

This will install:
- `@netlify/functions` - Netlify Functions runtime
- `@types/node` - TypeScript definitions
- `netlify-cli` - Netlify CLI tool
- `typescript` - TypeScript compiler

---

## Step 2: Install Netlify CLI Globally (if not already installed)

```bash
npm install -g netlify-cli
```

Verify installation:
```bash
netlify --version
```

---

## Step 3: Login to Netlify

```bash
netlify login
```

This will:
1. Open your browser
2. Ask you to authorize the Netlify CLI
3. Save your authentication token

---

## Step 4: Initialize Netlify Site

```bash
netlify init
```

Follow the prompts:
1. **What would you like to do?**
   - Choose: `Create & configure a new site`

2. **Team:**
   - Select your Netlify team

3. **Site name** (optional):
   - Enter: `fashionocracy-mock-api`
   - Or press Enter to get a random name

4. **Your build command (hugo build/yarn run build/etc):**
   - Leave blank or enter: `echo "No build step needed"`

5. **Directory to deploy?**
   - Enter: `.`

6. **Netlify functions folder:**
   - Enter: `netlify/functions`

The CLI will:
- Create a new site on Netlify
- Link your local project to the site
- Create a `.netlify` folder with site ID

---

## Step 5: Test Locally

Before deploying, test the functions locally:

```bash
netlify dev
```

This starts a local development server at `http://localhost:8888`

### Test Endpoints Locally

Open a new terminal and test:

```bash
# Test order lookup
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "http://localhost:8888/api/order-lookup?order_id=FASH-2025-00142"

# Test order tracking
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "http://localhost:8888/api/order-tracking?tracking_id=NVSGSH000142587"

# Test orders by email
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "http://localhost:8888/api/orders-by-email?email=sarah.chen@email.com"
```

Expected responses:
- Status code: 200
- JSON response with order data
- No errors

If you see errors:
- Check that API key matches
- Verify TypeScript files have no syntax errors
- Look at terminal output for error messages

---

## Step 6: Deploy to Production

```bash
netlify deploy --prod
```

This will:
1. Build your Netlify Functions
2. Upload them to Netlify
3. Deploy to production

You'll see output like:
```
Deploy path:        /Users/house/Developer/fashionocracy-mock-api
Functions path:     /Users/house/Developer/fashionocracy-mock-api/netlify/functions
Configuration path: /Users/house/Developer/fashionocracy-mock-api/netlify.toml

✔ Finished hashing 3 files
✔ CDN requesting 0 files
✔ Finished uploading 0 assets
✔ Deploy is live!

Logs:              https://app.netlify.com/sites/YOUR-SITE/deploys/DEPLOY-ID
Unique Deploy URL: https://DEPLOY-ID--YOUR-SITE.netlify.app
Website URL:       https://YOUR-SITE.netlify.app
```

**Save your Website URL!** You'll need it for Zendesk integration.

---

## Step 7: Test Production Endpoints

Replace `YOUR-SITE` with your actual Netlify site name:

```bash
# Test order lookup
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00142"

# Test order tracking
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-tracking?tracking_id=NVSGSH000142587"

# Test orders by email
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/orders-by-email?email=sarah.chen@email.com"
```

All should return 200 status with order data.

---

## Step 8: Verify in Netlify Dashboard

1. Go to https://app.netlify.com
2. Click on your site
3. Check:
   - ✅ Deploy status: Published
   - ✅ Functions: 3 functions deployed
   - ✅ No errors in deploy log

---

## Step 9: Test All Scenarios

Test each order to ensure data is correct:

```bash
# Scenario 1: Out for Delivery
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00142"

# Scenario 2: In Transit
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00175"

# Scenario 3: Pending Pickup
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00201"

# Scenario 4: Delivered
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00098"

# Scenario 5: Invalid Order (should return 404)
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-9999-99999"
```

---

## Step 10: Note Your API Details

Save these for Zendesk integration:

```
API Base URL: https://YOUR-SITE.netlify.app
API Key: fash-demo-2025-nv-key
Domain for Zendesk Connection: YOUR-SITE.netlify.app
```

---

## Troubleshooting

### Issue: "Command not found: netlify"
**Solution**: Install Netlify CLI globally
```bash
npm install -g netlify-cli
```

### Issue: "You must be logged in"
**Solution**: Login to Netlify
```bash
netlify login
```

### Issue: Functions not deploying
**Solution**: Check netlify.toml configuration
- Verify `functions = "netlify/functions"` is set
- Ensure .mts files are in netlify/functions/

### Issue: 500 errors in production
**Solution**: Check function logs
```bash
netlify functions:log
```
Or view in Netlify dashboard: Site → Functions → Click function → Logs

### Issue: CORS errors
**Solution**: Check netlify.toml headers
- Verify CORS headers are set correctly
- Headers should include `Access-Control-Allow-Origin: *`

### Issue: API key not working
**Solution**: Check exact header name
- Header must be: `x-api-key`
- Value must match exactly: `fash-demo-2025-nv-key`
- Case-sensitive

---

## Redeploying After Changes

If you make changes to the functions:

```bash
# Test locally first
netlify dev

# Deploy to production
netlify deploy --prod
```

---

## Monitoring

### View Function Logs

```bash
netlify functions:log --name order-lookup
```

Or in dashboard:
- Go to https://app.netlify.com
- Click your site
- Go to Functions tab
- Click on a function
- View logs

### View Deploy History

```bash
netlify open
```

Or manually:
- Go to https://app.netlify.com
- Click your site
- Go to Deploys tab
- See all deploy history

---

## Next Steps

Once deployed and tested:

1. ✅ API is live and working
2. ✅ All test scenarios pass
3. ✅ Endpoints return correct data
4. ✅ Error handling works

**Now proceed to Zendesk integration:**
- See `ZENDESK_INTEGRATION_GUIDE.md`
- Create Zendesk Connection
- Configure AI Agent
- Test end-to-end flow

---

## Production Checklist

Before using in production:

- [ ] API deployed to Netlify
- [ ] All endpoints tested and working
- [ ] API key secured (consider environment variable)
- [ ] CORS headers configured correctly
- [ ] Error handling tested
- [ ] Zendesk connection created
- [ ] AI Agent configured and published
- [ ] End-to-end testing complete
- [ ] Monitoring set up
- [ ] Team trained on usage

---

## Support

For deployment issues:
- **Netlify Status**: https://www.netlifystatus.com/
- **Netlify Support**: https://answers.netlify.com/
- **Documentation**: https://docs.netlify.com/

For function issues:
- Check logs: `netlify functions:log`
- Test locally: `netlify dev`
- Review code for errors
