# EventOnPoint - GitHub & Vercel Deployment

## 🚀 Deploy to GitHub & Vercel

### Step 1: Push to GitHub

```bash
# Navigate to project root
cd "c:\Users\User\New folder\EventOnPoint"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - EventOnPoint MVP"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/eventonpoint.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Frontend on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=your-backend-url
   ```

6. Click "Deploy"

### Step 3: Deploy Backend

For the backend, use one of these options:

**Option A: Railway**
- Go to [railway.app](https://railway.app)
- Connect GitHub repo
- Select `backend` folder
- Add environment variables from `.env.example`

**Option B: Render**
- Go to [render.com](https://render.com)
- New Web Service → Connect GitHub
- Root Directory: `backend`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`

**Option C: Heroku**
```bash
heroku create eventonpoint-api
heroku config:set DATABASE_URL=your-mongodb-url
heroku config:set JWT_SECRET=your-secret
git subtree push --prefix backend heroku main
```

### Step 4: Update Frontend Environment

After backend is deployed, update Vercel environment variable:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

Then redeploy on Vercel.

## 📋 Pre-Deployment Checklist

- [ ] MongoDB Atlas database created
- [ ] Environment variables configured
- [ ] `.gitignore` excludes sensitive files
- [ ] Backend deployed and accessible
- [ ] Frontend environment variables updated
- [ ] Test authentication flow

## 🔗 Useful Links

- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
