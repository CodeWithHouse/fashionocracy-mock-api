# GitHub Setup & Automatic Netlify Deployment

## 🎯 Goal

Set up automatic deployment: Push to GitHub → Automatically deploys to Netlify

---

## Step 1: Create GitHub Repository (2 minutes)

### Option A: Via GitHub Website

1. Go to https://github.com/new
2. Configure:
   - **Repository name**: `fashionocracy-mock-api`
   - **Description**: `Mock Ninja Van API for Fashionocracy × Zendesk AI Agent Demo`
   - **Visibility**: Public or Private (your choice)
   - **Do NOT** initialize with README, .gitignore, or license (we already have these)
3. Click **Create repository**
4. **Save the repository URL** (e.g., `https://github.com/YOUR-USERNAME/fashionocracy-mock-api.git`)

### Option B: Via GitHub CLI (if installed)

```bash
cd /Users/house/Developer/fashionocracy-mock-api
gh repo create fashionocracy-mock-api --public --source=. --remote=origin
```

---

## Step 2: Push Code to GitHub (1 minute)

The repository is already initialized with git. Now push to GitHub:

```bash
cd /Users/house/Developer/fashionocracy-mock-api

# Add all files
git add .

# Commit
git commit -m "Initial commit: Fashionocracy Mock API with Ninja Van tracking

- 3 Netlify Functions (order-lookup, order-tracking, orders-by-email)
- 5 complete mock orders with Ninja Van tracking data
- API key authentication
- CORS configured for Zendesk
- Comprehensive documentation
- Automated test suite"

# Add GitHub remote (replace YOUR-USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/fashionocracy-mock-api.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 3: Connect Netlify to GitHub (3 minutes)

### 3.1 Login to Netlify

1. Go to https://app.netlify.com
2. Click **Log in** (or create account if needed)

### 3.2 Import from GitHub

1. Click **Add new site** → **Import an existing project**
2. Choose **Deploy with GitHub**
3. Authorize Netlify to access your GitHub account (if not already)
4. Select the **fashionocracy-mock-api** repository
5. Configure build settings:
   - **Branch to deploy**: `main`
   - **Build command**: Leave blank (no build needed)
   - **Publish directory**: `.`
   - **Functions directory**: `netlify/functions` (should auto-detect)
6. Click **Deploy site**

### 3.3 Configure Site Name

1. Once deployed, click **Site settings**
2. Go to **General** → **Site details**
3. Click **Change site name**
4. Enter: `fashionocracy-mock-api` (or your preferred name)
5. Click **Save**

Your API will be live at: `https://fashionocracy-mock-api.netlify.app`

---

## Step 4: Verify Deployment (1 minute)

### Check Deployment Status

1. Go to **Deploys** tab in Netlify dashboard
2. Wait for "Published" status (usually 1-2 minutes)
3. Click on the deploy to see build logs

### Test API Endpoint

```bash
# Replace YOUR-SITE with your actual Netlify site name
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00142"
```

Expected: 200 OK with JSON order data

---

## 🎉 Automatic Deployment is Now Active!

From now on:
1. **Make changes** to your code locally
2. **Commit changes**: `git add . && git commit -m "your message"`
3. **Push to GitHub**: `git push`
4. **Netlify automatically deploys** within 1-2 minutes!

You can watch deployments in the Netlify dashboard.

---

## Environment Variables (Optional)

If you want to use environment variables instead of hardcoded values:

1. In Netlify dashboard, go to **Site settings** → **Environment variables**
2. Add variable:
   - **Key**: `API_KEY`
   - **Value**: `fash-demo-2025-nv-key`
3. Update your functions to use `process.env.API_KEY`
4. Commit and push changes

---

## Monitoring & Logs

### View Function Logs

1. Go to Netlify dashboard
2. Click **Functions** tab
3. Click on a function name
4. View real-time logs

### View Deploy History

1. Go to **Deploys** tab
2. See all past deployments
3. Click any deploy to see:
   - Build logs
   - Deploy preview
   - Function logs

---

## Troubleshooting

### Issue: "Repository not found"

**Solution**: 
- Verify repository is created on GitHub
- Check repository URL in `git remote -v`
- Ensure you have access permissions

### Issue: Netlify deployment fails

**Solution**:
- Check build logs in Netlify dashboard
- Verify netlify.toml is in root directory
- Ensure functions are in `netlify/functions/`

### Issue: API returns 404 after deployment

**Solution**:
- Check Functions tab in Netlify dashboard
- Verify functions are listed and deployed
- Check function logs for errors

### Issue: CORS errors

**Solution**:
- Verify netlify.toml has CORS headers
- Check that redirects are configured
- Test with curl first (no CORS in server-to-server)

---

## Making Updates

### To update the API:

```bash
cd /Users/house/Developer/fashionocracy-mock-api

# Make your changes to files

# Commit changes
git add .
git commit -m "Description of changes"

# Push to GitHub (triggers automatic deployment)
git push
```

### To add more orders:

1. Edit `netlify/functions/mock-data.mts`
2. Add new order to `MOCK_ORDERS` array
3. Commit and push
4. Netlify automatically redeploys

---

## Next Steps After Deployment

Once your API is live on Netlify:

1. ✅ **Test all endpoints** with the test script
2. ✅ **Configure Zendesk Connection** with your Netlify URL
3. ✅ **Set up Zendesk AI Agent** (see ZENDESK_INTEGRATION_GUIDE.md)
4. ✅ **Test end-to-end** with messaging widget
5. ✅ **Monitor performance** in Netlify dashboard

---

## Benefits of GitHub + Netlify

✅ **Automatic deployments** on every push
✅ **Deploy previews** for pull requests
✅ **Rollback capability** to previous deployments
✅ **Version control** for all changes
✅ **Collaboration** via GitHub (team can contribute)
✅ **CI/CD pipeline** ready to expand

---

## Repository Information

Save these for reference:

```
GitHub Repository: https://github.com/YOUR-USERNAME/fashionocracy-mock-api
Netlify Site: https://fashionocracy-mock-api.netlify.app
API Key: fash-demo-2025-nv-key
API Endpoints:
  - /api/order-lookup?order_id={id}
  - /api/order-tracking?tracking_id={id}
  - /api/orders-by-email?email={email}
```

---

## Security Note

The API key (`fash-demo-2025-nv-key`) is visible in the code. This is fine for a demo/mock API. For production:

- Store API key in Netlify environment variables
- Use OAuth2 for real Ninja Van API
- Implement rate limiting
- Add request logging

---

## Support

- **Netlify Documentation**: https://docs.netlify.com
- **GitHub Documentation**: https://docs.github.com
- **Netlify Status**: https://www.netlifystatus.com
- **GitHub Status**: https://www.githubstatus.com

---

## Summary

You now have:
- ✅ Code in GitHub repository
- ✅ Automatic Netlify deployments
- ✅ Version control for all changes
- ✅ Easy collaboration and updates

Every time you push to GitHub, Netlify automatically deploys your changes!

**Ready to configure Zendesk? See ZENDESK_INTEGRATION_GUIDE.md**
