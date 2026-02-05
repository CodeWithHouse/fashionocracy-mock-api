# 🚀 Deploy to GitHub & Netlify

## Quick Setup (5 minutes)

Follow these steps to deploy your Fashionocracy Mock API:

---

## Step 1: Create GitHub Repository

### Option A: GitHub Website (Easiest)

1. Go to https://github.com/new
2. Configure:
   - **Repository name**: `fashionocracy-mock-api`
   - **Description**: `Mock Ninja Van API for Fashionocracy × Zendesk AI Agent Demo`
   - **Visibility**: Choose Public or Private
   - ⚠️ **Do NOT check** "Initialize with README" (we already have files)
3. Click **Create repository**
4. You'll see a page with commands - **keep this open**

### Option B: GitHub CLI (If installed)

```bash
gh repo create fashionocracy-mock-api --public --source=. --remote=origin --push
```

If you use this option, skip to Step 3.

---

## Step 2: Push to GitHub

Copy these commands (replace `YOUR-USERNAME` with your GitHub username):

```bash
cd /Users/house/Developer/fashionocracy-mock-api

# Add GitHub remote
git remote add origin https://github.com/YOUR-USERNAME/fashionocracy-mock-api.git

# Push to GitHub
git push -u origin main
```

You'll be asked for credentials:
- **Username**: Your GitHub username
- **Password**: Your GitHub personal access token (not your password!)

> **Need a token?** Go to https://github.com/settings/tokens/new
> - Note: "Netlify deployment"
> - Expiration: 90 days
> - Scopes: Check "repo"
> - Generate token and copy it

---

## Step 3: Connect Netlify to GitHub

### 3.1 Login to Netlify

Go to https://app.netlify.com and log in (or sign up - it's free!)

### 3.2 Create New Site

1. Click **Add new site** → **Import an existing project**
2. Click **Deploy with GitHub**
3. **Authorize Netlify** to access your GitHub (first time only)
4. **Select repository**: `fashionocracy-mock-api`

### 3.3 Configure Deployment

Netlify should auto-detect everything, but verify:

- **Branch to deploy**: `main` ✅
- **Build command**: (leave blank) ✅
- **Publish directory**: `.` ✅
- **Functions directory**: `netlify/functions` ✅

Click **Deploy site**

### 3.4 Customize Site Name

1. Once deployed, click **Site settings**
2. Under **Site details**, click **Change site name**
3. Enter: `fashionocracy-mock-api` (if available)
4. Click **Save**

**Your API is now live!** 🎉

URL: `https://fashionocracy-mock-api.netlify.app` (or your custom name)

---

## Step 4: Test Your API

```bash
# Test order lookup (replace YOUR-SITE with your actual site name)
curl -H "x-api-key: fash-demo-2025-nv-key" \
  "https://YOUR-SITE.netlify.app/api/order-lookup?order_id=FASH-2025-00142"
```

Expected response:
```json
{
  "success": true,
  "order": {
    "order_id": "FASH-2025-00142",
    "customer_name": "Sarah Chen",
    "shipping": {
      "status": "On Vehicle for Delivery",
      ...
    }
  }
}
```

✅ **If you see this, your API is working!**

---

## Step 5: Save Your API Details

Write these down for Zendesk integration:

```
GitHub Repository: https://github.com/YOUR-USERNAME/fashionocracy-mock-api
Netlify Site URL: https://YOUR-SITE.netlify.app
API Key: fash-demo-2025-nv-key
Netlify Domain (for Zendesk): YOUR-SITE.netlify.app
```

---

## 🎉 Automatic Deployment is Active!

From now on, every time you push to GitHub:
1. Netlify automatically detects the push
2. Builds and deploys your changes
3. Your API updates in 1-2 minutes

---

## Next Steps

1. ✅ **API is deployed** on Netlify
2. ✅ **Automatic deployment** configured
3. ⏳ **Configure Zendesk** (see ZENDESK_INTEGRATION_GUIDE.md)
4. ⏳ **Test end-to-end** with AI Agent

---

## Troubleshooting

### "Permission denied" when pushing to GitHub

**Solution**: Use a Personal Access Token instead of password
- Go to https://github.com/settings/tokens/new
- Create token with "repo" scope
- Use token as password when pushing

### Can't find repository in Netlify

**Solution**: 
- Refresh the repository list
- Make sure you authorized Netlify for the correct GitHub account
- Check repository is public (or Netlify has access to private repos)

### Deployment failed in Netlify

**Solution**:
- Check **Deploys** tab → click failed deploy → view logs
- Most common: Missing dependencies (run `npm install` locally)
- Check netlify.toml is in root directory

### API returns 404

**Solution**:
- Go to **Functions** tab in Netlify dashboard
- Verify 3 functions are listed and deployed
- Check function logs for errors
- Verify netlify.toml has correct paths

---

## Need More Help?

- **Detailed Deployment Guide**: See `GITHUB_SETUP.md`
- **Zendesk Integration**: See `ZENDESK_INTEGRATION_GUIDE.md`
- **API Documentation**: See `README.md`
- **Quick Start**: See `QUICK_START.md`

---

## Making Updates Later

```bash
cd /Users/house/Developer/fashionocracy-mock-api

# Make changes to your code

# Commit and push
git add .
git commit -m "Your change description"
git push

# Netlify automatically deploys!
```

Watch the deployment progress in Netlify dashboard → **Deploys** tab.

---

## 🎯 You're Ready!

Once your API is deployed, move on to Zendesk configuration to complete your automated order tracking system!

**See ZENDESK_INTEGRATION_GUIDE.md for next steps.**
