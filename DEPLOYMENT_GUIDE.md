# 🚀 Full Guide: Upload to GitHub & Deploy on Vercel

This guide walks you through pushing your **E-commerce Website** to [GitHub](https://github.com/GeriejeydEspina/E-COMMERCE-WEBSITE) and deploying it on **Vercel**.

---

## Part 1: Upload Your Project to GitHub

### Step 1: Install Git (if you don’t have it)

1. Download Git for Windows: https://git-scm.com/download/win  
2. Run the installer and use the default options.  
3. Open a **new** PowerShell or Command Prompt after installation.

### Step 2: Open Your Project Folder in Terminal

```powershell
cd "C:\Users\USER\Downloads\E-commerce Website"
```

### Step 3: Initialize Git (if this folder isn’t a repo yet)

```powershell
git init
```

If you see “Reinitialized existing Git repository”, that’s fine.

### Step 4: Add All Project Files

```powershell
git add .
```

This stages everything. The `.gitignore` file ensures `node_modules` and `dist` are **not** uploaded.

### Step 5: Create Your First Commit

```powershell
git commit -m "Initial commit: ShopHub e-commerce frontend"
```

### Step 6: Connect to Your GitHub Repository

Use your repo URL (replace with your username if different):

```powershell
git remote add origin https://github.com/GeriejeydEspina/E-COMMERCE-WEBSITE.git
```

If you already have `origin` and want to replace it:

```powershell
git remote remove origin
git remote add origin https://github.com/GeriejeydEspina/E-COMMERCE-WEBSITE.git
```

### Step 7: Rename Branch to `main` (if needed)

```powershell
git branch -M main
```

### Step 8: Push to GitHub

```powershell
git push -u origin main
```

- If asked to sign in, use your **GitHub username** and a **Personal Access Token** (not your GitHub password).  
  Create a token: GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token**, enable **repo**, then use the token as the password when Git asks.  
- If the repo already has a README and Git says “unrelated histories”, use:

  ```powershell
  git pull origin main --allow-unrelated-histories
  git push -u origin main
  ```

Your full project is now on GitHub.

---

## Part 2: Deploy on Vercel

### Step 1: Create a Vercel Account

1. Go to **https://vercel.com**  
2. Click **Sign Up** and choose **Continue with GitHub**.  
3. Authorize Vercel so it can read your repositories.

### Step 2: Import Your GitHub Project

1. On Vercel’s dashboard, click **Add New…** → **Project**.  
2. Find **E-COMMERCE-WEBSITE** (or `GeriejeydEspina/E-COMMERCE-WEBSITE`) in the list and click **Import**.

### Step 3: Configure the Project

- **Framework Preset:** Vite (should be auto-detected).  
- **Root Directory:** Leave as **./** (project root).  
- **Build Command:** `npm run build` (default).  
- **Output Directory:** `dist` (Vite’s default).  
- **Install Command:** `npm install`.

Do **not** change these unless you use a different build setup.

### Step 4: Environment Variables (optional for now)

- Your app uses **mock product data** when the API is unavailable, so it will run on Vercel without any env vars.  
- When you have a **live API** (e.g. hosted PHP/Node backend), add:

  - **Name:** `VITE_API_BASE_URL`  
  - **Value:** `https://your-api-domain.com/api`  

  Then in code you’d use `import.meta.env.VITE_API_BASE_URL` instead of `http://localhost/...`. You can add this later.

Click **Deploy**.

### Step 5: Wait for the Build

- Vercel will run `npm install` and `npm run build`.  
- When the build finishes, you’ll get a URL like:

  **https://e-commerce-website-xxxx.vercel.app**

Click it to open your live site.

### Step 6: Later Updates (push = redeploy)

After you change code and want to update the live site:

```powershell
cd "C:\Users\USER\Downloads\E-commerce Website"
git add .
git commit -m "Describe your changes here"
git push origin main
```

Vercel will automatically build and redeploy.

---

## Quick Reference

| Task           | Command / action |
|----------------|------------------|
| First-time push | `git init` → `git add .` → `git commit -m "..."` → `git remote add origin <repo-url>` → `git branch -M main` → `git push -u origin main` |
| Update GitHub  | `git add .` → `git commit -m "..."` → `git push origin main` |
| Deploy         | Push to `main` on GitHub; Vercel deploys automatically. |
| Build locally  | `npm run build` (output in `dist/`). |

---

## Notes

1. **Backend (PHP/WAMP)**  
   The site currently calls `http://localhost/ecommerce-api/api`. On Vercel only the **frontend** is deployed. Until you host your API somewhere and point the app to it (e.g. with `VITE_API_BASE_URL`), the live site will use **mock products** and won’t use your real database.

2. **Custom domain (optional)**  
   In Vercel: Project → **Settings** → **Domains** to add your own domain.

3. **Repo link**  
   GitHub repo: [GeriejeydEspina/E-COMMERCE-WEBSITE](https://github.com/GeriejeydEspina/E-COMMERCE-WEBSITE)

You’re done. Your full file set is on GitHub and your site can be deployed (and redeployed) on Vercel using this guide.
