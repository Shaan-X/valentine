---
description: How to deploy the Valentine app to Vercel
---

# Deploying to Vercel

Vercel is the best way to host Next.js applications. Follow these steps to go live:

## Method 1: Deploy via GitHub (Recommended)

1. **Push your code to GitHub**:
    - Create a new repository on GitHub.
    - Push your local code:
      ```bash
      git init
      git add .
      git commit -m "Initial commit"
      git branch -M main
      git remote add origin <your-repo-url>
      git push -u origin main
      ```

2. **Connect to Vercel**:
    - Go to [vercel.com](https://vercel.com) and sign in.
    - Click **"Add New"** > **"Project"**.
    - Import your GitHub repository.

3. **Configure & Deploy**:
    - Vercel will automatically detect Next.js.
    - Click **"Deploy"**. Your app will be live in seconds!

## Method 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login and Deploy**:
   ```bash
   vercel login
   vercel
   ```
   Follow the prompts to link your project and deploy.

3. **Production Deploy**:
   Once you're ready for production:
   ```bash
   vercel --prod
   ```

## Essential Tips
- **Environment Variables**: If you add any `.env` variables later, make sure to add them in the Vercel Dashboard under **Project Settings > Environment Variables**.
- **Domain**: You can add a custom domain (e.g., `valentine-for-utsha.com`) in the **Settings > Domains** tab on Vercel.
