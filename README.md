# Avishek Pal — Portfolio ("INTELLIGENCE, BUILT.")

A cinematic editorial personal portfolio built with **React, Vite, Three.js (React Three Fiber), and GSAP**, designed from the ground up to run **100% statically and for FREE on GitHub Pages** (no backend server, database, or paid hosting required).

---

## A. How to Run This Website Locally

You only need two free programs installed on your computer:
1. **Node.js** (LTS version) — download from [https://nodejs.org](https://nodejs.org)
2. **Visual Studio Code (VS Code)** — download from [https://code.visualstudio.com](https://code.visualstudio.com)

### Step-by-step instructions
1. Open **VS Code**.
2. Click **File → Open Folder...** and select this `portfolio` folder.
3. Open the integrated terminal inside VS Code by pressing **`Ctrl + ~`** (or top menu **Terminal → New Terminal**).
4. First time only, install all required packages by typing:
   ```bash
   npm install
   ```
   Press **Enter** and wait until it finishes.
5. Start the local preview server by typing:
   ```bash
   npm run dev
   ```
6. Hold **`Ctrl`** and click the local link shown in the terminal (for example `http://localhost:5173/avishek-pal-portfolio/`). Your website will open in your browser!
7. To stop the local server, click inside the terminal and press **`Ctrl + C`**.

---

## B. How to Change Your Profile Picture

Your uploaded portrait is already saved at:
- `public/images/profile.jpg`

To replace it with a different photo later:
1. Open the folder `public/images/`.
2. Delete or rename the existing `profile.jpg`.
3. Copy your new portrait photo into `public/images/` and name it **`profile.jpg`** (exact lowercase spelling).
4. If the photo is missing, the site automatically shows an editorial `AP` placeholder so the page never looks broken.

---

## C. How to Replace Project Images

All project images live inside:
- `public/projects/`

Current filenames used by the 5 initial projects:
- `public/projects/ai-farm.jpg` — Project 01 (AI Farm)
- `public/projects/hr-assistant.jpg` — Project 02 (Intelligent HR Recruiter Assistant)
- `public/projects/airwise.jpg` — Project 03 (AIRWISE AI)
- `public/projects/ridewise.jpg` — Project 04 (RideWise Assist)
- `public/projects/sportinjury.jpg` — Project 05 (SportInjury)

To replace any project image:
1. Open `public/projects/`.
2. Replace the `.jpg` file using the **exact same filename** (or update the `image` field for that project in `src/data/projects.js`).
3. Keep image files under ~500 KB–1 MB for fast loading.

---

## D. How to Add a New Project (No Component Editing Needed)

You never need to edit `Projects.jsx` or `ProjectCard.jsx` to add new projects!

1. Save your new project image inside `public/projects/` (for example `public/projects/paintiq-ai.jpg`).
2. Open `src/data/projects.js`.
3. Copy and paste this complete example inside the `export const projects = [ ... ];` array:

```js
  {
    id: 'paintiq-ai',
    slug: 'paintiq-ai',
    projectNumber: '06',
    title: 'PAINTIQ AI',
    category: 'Generative AI · Computer Vision',
    categories: ['Generative AI', 'Data Science', 'Analytics'],
    filterCategories: ['GENERATIVE AI', 'DATA ANALYTICS'],
    description:
      'AI-powered room paint preview, CIELAB shade matching, and automated cost estimation.',
    detailedDescription:
      'Built an intelligent paint consultation platform using Python, Streamlit, and the Gemini API to transform shade catalogues into CIELAB colour space and automate paint quantity and cost estimation.',
    longDescription:
      'PaintIQ AI helps interior teams and customers preview room shades and compute paint quantity and cost estimates automatically.',
    problem:
      'Manual shade matching and paint area calculations across physical catalogs are slow and error-prone.',
    solution:
      'Converted shade catalogs into perceptual CIELAB space and connected Gemini API room visualization inside Streamlit.',
    architecture:
      'Python preprocessing pipeline + CIELAB similarity search + Gemini API multimodal preview in Streamlit.',
    features: [
      'AI-powered room paint preview',
      'CIELAB colour-space similarity matching',
      'Automated paint quantity and cost calculation',
    ],
    technologies: ['Python', 'Streamlit', 'Gemini API', 'CIELAB', 'Data Processing'],
    image: 'projects/paintiq-ai.jpg',
    gallery: ['projects/paintiq-ai.jpg'],
    github: 'https://github.com/YOUR-USERNAME/paintiq-ai',
    liveDemo: 'https://your-demo-link.com',
    demo: 'https://your-demo-link.com',
    results: [],
    featured: true,
    storyTheme: 'mobility',
    theme: {
      background: '#111827',
      backgroundSecondary: '#0B111E',
      surface: '#1A2438',
      surfaceSecondary: '#24314B',
      textPrimary: '#F3F6FB',
      textSecondary: '#B6C4DB',
      textMuted: '#8396B5',
      accent: '#38BDF8',
      accentSecondary: '#A855F7',
      glow: 'rgba(56, 189, 248, 0.28)',
      gradient:
        'radial-gradient(circle at 70% 40%, rgba(56, 189, 248, 0.2) 0%, rgba(168, 85, 247, 0.12) 40%, transparent 74%)',
      lighting: 'rgba(56, 189, 248, 0.18)',
      btnBg: '#F3F6FB',
      btnFg: '#111827',
      robotShell: '#E2EBF8',
      robotAccent: '#C4D4EE',
      eyeColor: '#38BDF8',
      eyeGlow: '#60A5FA',
    },
  },
```

4. Save `src/data/projects.js` and push your changes to GitHub. Your new project will automatically appear on the website and work with the category filters (`ALL`, `GENERATIVE AI`, `MACHINE LEARNING`, `DATA ANALYTICS`).

---

## E. How to Replace Your Resume PDF

1. Export your resume as a PDF file and name it **`resume.pdf`**.
2. Place it inside the `public/` folder so its path is:
   - `public/resume.pdf`
3. Every **Resume** / **VIEW RESUME** button in the navigation bar, hero section, and contact section automatically opens `public/resume.pdf` (even when deployed under a GitHub Pages repository path).
4. Until you add `public/resume.pdf`, clicking Resume opens a clean placeholder modal instead of a broken 404 error.

---

## F. How to Upload Your Code to GitHub

1. Create a free account at [https://github.com](https://github.com) if you don't have one.
2. Install **Git** from [https://git-scm.com](https://git-scm.com) (use default installation options).
3. On GitHub, click the **`+`** icon (top right) → **New repository**.
4. Enter a repository name, for example:
   ```text
   avishek-pal-portfolio
   ```
   Set visibility to **Public**, leave "Add a README" unchecked, and click **Create repository**.
5. Open the terminal in VS Code inside your `portfolio` folder and run these commands one by one (replace `YOUR-USERNAME` with your GitHub username):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/avishek-pal-portfolio.git
   git push -u origin main
   ```

---

## G. How to Deploy to GitHub Pages (Free Hosting)

### Understanding the Base Path (Important!)
When GitHub Pages hosts a repository named `avishek-pal-portfolio`, your live URL is:
- `https://YOUR-USERNAME.github.io/avishek-pal-portfolio/`

Because the site lives inside `/avishek-pal-portfolio/` instead of `/`, Vite needs the matching `base` path.
- In **`vite.config.js`**, there is one clearly labeled setting at the top:
  ```js
  const REPO_NAME = 'avishek-pal-portfolio';
  ```
  - Change `'avishek-pal-portfolio'` if you pick a different repository name and want local `npm run build` / `npm run preview` to match it.
  - Set `REPO_NAME = ''` only if your repository is named `YOUR-USERNAME.github.io`.
- **Bonus:** The included GitHub Actions file (`.github/workflows/deploy.yml`) automatically detects your GitHub repository name during deployment and configures `VITE_BASE_PATH` for you!

### Enabling GitHub Pages in 4 Clicks
1. Open your repository on GitHub.
2. Click **Settings** (top tab) → **Pages** (left sidebar).
3. Under **Build and deployment → Source**, select **GitHub Actions** (do *not* choose "Deploy from a branch").
4. Go to the **Actions** tab at the top of your repository:
   - You will see the workflow **"Deploy Portfolio to GitHub Pages"** running (or click **Run workflow** to trigger it manually anytime).
   - Wait 1–2 minutes until both `build` and `deploy` show green checkmarks.
5. Your live website URL will appear right inside the `deploy` job and under **Settings → Pages**, looking like:
   ```text
   https://YOUR-USERNAME.github.io/avishek-pal-portfolio/
   ```

---

## H. How to Update Your Portfolio Later

Whenever you want to update anything:
- **Projects:** edit `src/data/projects.js` and add images in `public/projects/`
- **Profile, LinkedIn, GitHub, Skills, Education, Experience:** edit `src/data/profile.js`
- **Profile Photo:** replace `public/images/profile.jpg`
- **Resume:** place or replace `public/resume.pdf`

Then save your files and run these 3 commands in the VS Code terminal:
```bash
git add .
git commit -m "Update portfolio content"
git push
```
GitHub Actions will automatically rebuild and redeploy your updated website within 1–2 minutes.
