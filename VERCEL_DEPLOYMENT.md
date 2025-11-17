# Deploying to Vercel

This guide will walk you through deploying your image gallery app to Vercel.

## Important: File Storage on Vercel

Vercel uses serverless functions that don't support persistent file storage. The app has been updated to use **Vercel Blob Storage** for image storage, which is the recommended solution for Vercel deployments.

## Prerequisites

1. A GitHub, GitLab, or Bitbucket account
2. A Vercel account (sign up at [vercel.com](https://vercel.com))
3. Your Neon Postgres database connection string
4. Vercel Blob Storage (free tier available)

## Step 1: Push Your Code to GitHub

1. Initialize git (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub and push your code:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Set Up Vercel Blob Storage

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to **Storage** → **Create Database**
3. Select **Blob** (or **Postgres** if you want to use Vercel Postgres instead of Neon)
4. Create a new Blob store
5. Copy the `BLOB_READ_WRITE_TOKEN` - you'll need this for environment variables

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. Add Environment Variables:
   - `DATABASE_URL`: Your Neon Postgres connection string
   - `BLOB_READ_WRITE_TOKEN`: Your Vercel Blob Storage token

6. Click **Deploy**

### Option B: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variables:
   ```bash
   vercel env add DATABASE_URL
   vercel env add BLOB_READ_WRITE_TOKEN
   ```

5. Redeploy to apply environment variables:
   ```bash
   vercel --prod
   ```

## Step 4: Set Up Database

After deployment, you need to run Prisma migrations:

1. Install Vercel CLI (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. Pull environment variables:
   ```bash
   vercel env pull .env.local
   ```

3. Generate Prisma Client and push schema:
   ```bash
   npm run db:generate
   npx prisma db push
   ```

Alternatively, you can use Vercel's Postgres database instead of Neon:

1. Create a Postgres database in Vercel Dashboard
2. Use the connection string provided by Vercel as your `DATABASE_URL`
3. Vercel Postgres works seamlessly with Prisma

## Step 5: Configure Build Settings

Vercel should auto-detect Next.js, but verify these settings:

- **Build Command**: `npm run build` or `prisma generate && next build`
- **Install Command**: `npm install`
- **Output Directory**: `.next` (default)

You may need to add a build script that generates Prisma Client:

Update `package.json`:
```json
{
  "scripts": {
    "build": "prisma generate && next build"
  }
}
```

## Step 6: Verify Deployment

1. Visit your deployed URL (e.g., `https://your-app.vercel.app`)
2. Go to `/dashboard`
3. Try uploading an image
4. Check if it appears on the home page

## Environment Variables Summary

Make sure these are set in Vercel Dashboard → Settings → Environment Variables:

- `DATABASE_URL`: Your Neon Postgres connection string
- `BLOB_READ_WRITE_TOKEN`: Your Vercel Blob Storage token

## Troubleshooting

### Images not uploading
- Verify `BLOB_READ_WRITE_TOKEN` is set correctly
- Check Vercel function logs in the dashboard

### Database connection errors
- Verify `DATABASE_URL` is set correctly
- Ensure your Neon database allows connections from Vercel's IPs
- Check that you've run `prisma db push` to create tables

### Build errors
- Ensure `prisma generate` runs before build
- Check that all dependencies are in `package.json`
- Review build logs in Vercel dashboard

### Images not displaying
- Check that image URLs are correct
- Verify Blob Storage is accessible
- Check browser console for errors

## Cost Considerations

- **Vercel**: Free tier includes 100GB bandwidth and serverless functions
- **Vercel Blob Storage**: Free tier includes 1GB storage
- **Neon Postgres**: Free tier available with generous limits

## Next Steps

- Set up a custom domain in Vercel
- Configure image optimization settings
- Set up monitoring and analytics
- Consider adding authentication for the dashboard

