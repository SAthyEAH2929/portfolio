# 🎮 Sathya Naryananan B — Portfolio Phase 1

An interactive, responsive **GTA Open World Simulation Portfolio** for **Sathya Naryananan B** (Game Developer & Full-Stack Developer).

---

## 🌟 Key Features

- **🗺️ Dual Map Selection Screen**:
  - **Map 1: Game Development Metropolis** (Unity 3D Engine, C# Game Mechanics, Level Design, Haunted House 3D horror game).
  - **Map 2: Full-Stack Dev Coastline** (MERN Stack, React.js Frontend, Node & Express RESTful APIs, MongoDB, GameHub social platform).
  - **Explorer Avatar Selection**: Male Explorer (Ren Gokul) or Female Explorer (Aoi Maya).
- **🏙️ Realistic GTA City Simulation**:
  - Textured asphalt roads, crosswalks, sidewalk curbs, lush trees, and modern buildings.
  - Driveable realistic muscle cars, sports sedans, and street bikes (`[F]` to enter/drive).
  - Web Audio API procedural GTA radio synthesizer and engine sound effects.
  - Minimap GPS radar with live waypoint markers.
- **🏢 Interactive Resume Districts**:
  - Interactive Flashlight Horror Room Simulator (Unity 3D Haunted House showcase).
  - Live Review & Feedback Simulator (GameHub showcase).
  - Interactive Unity & MERN skill trees.
  - Education & Certifications display.
- **📱 iFruit Smartphone (`TAB`) & Recruiter Fast View (1-Click Printable Resume)**.

---

## 🚀 Deployment Guide (Vercel & Render)

This project is a high-performance, purely client-side web application. It requires zero server build steps and can be hosted completely **free** on both **Vercel** and **Render**.

---

### ⚡ Deploying to Vercel (Fast & Global CDN)

#### Method 1: Via Vercel Dashboard (Recommended)
1. Push your latest changes to GitHub:
   ```bash
   git add .
   git commit -m "Add Vercel and Render configs"
   git push origin main
   ```
2. Go to [vercel.com](https://vercel.com) and log in with your **GitHub** account.
3. On your dashboard, click **"Add New..."** ➔ **"Project"**.
4. Find the **`portfolio_phase_1`** repository (or `SAthyEAH2929/portfolio_phase_1`) and click **"Import"**.
5. Configure Project Settings:
   - **Framework Preset**: `Other` (or auto-detected)
   - **Root Directory**: `./` (leave default)
   - **Build Command**: *(leave empty)*
   - **Output Directory**: *(leave empty / root)*
6. Click **"Deploy"**.
7. In ~15 seconds, your portfolio will be live at `https://portfolio-phase-1-<your-username>.vercel.app` with free automated SSL and global CDN!

#### Method 2: Via Vercel CLI (Terminal)
Run the following command in this directory:
```bash
npx vercel
```
- Log in if prompted.
- Follow the interactive prompts (press Enter to accept defaults).
- For production deployment:
```bash
npx vercel --prod
```

---

### 🌐 Deploying to Render (Free Static Site)

#### Method 1: Via Render Dashboard (Static Site)
1. Go to [dashboard.render.com](https://dashboard.render.com) and log in with **GitHub**.
2. Click the **"New +"** button at the top right and select **"Static Site"**.
3. Under **"Connect a repository"**, select your **`SAthyEAH2929/portfolio_phase_1`** repository.
4. Fill in the deployment details:
   - **Name**: `sathya-portfolio` (or your preferred name)
   - **Branch**: `main`
   - **Root Directory**: *(leave blank)*
   - **Build Command**: *(leave blank)*
   - **Publish Directory**: `.` (or `./`)
5. Click **"Create Static Site"**.
6. Render will immediately deploy your portfolio. Your live URL will be `https://sathya-portfolio.onrender.com`.

#### Method 2: Via Render Blueprints (`render.yaml`)
This repository includes a pre-configured `render.yaml`.
1. In the Render Dashboard, click **"New +"** ➔ **"Blueprint"**.
2. Select your repository `SAthyEAH2929/portfolio_phase_1`.
3. Click **"Apply"** — Render will automatically read `render.yaml` and provision your static site instantly.

---

### 🐙 Deploying to GitHub Pages (Alternative)

1. In your GitHub repository:
   - Go to **Settings** > **Pages** (in the left sidebar).
   - Under **Build and deployment** > **Branch**, select `main` and folder `/ (root)`, then click **Save**.
2. Your portfolio will be live at:
   `https://SAthyEAH2929.github.io/portfolio_phase_1/`

---

## 💻 Local Development

Run with any local static server:
```bash
npx serve -l 3000
```
Open `http://localhost:3000` in your browser.

