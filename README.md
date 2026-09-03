# Gargi Singh - Personal Portfolio Website

A modern, high-performance, and responsive personal portfolio website built from scratch for **Gargi Singh** (Computer Science Engineering Student at Lovely Professional University).

![Portfolio Preview](assets/images/hero-developer.svg)

---

## 🌟 Features & Highlights

- **Pure Frontend Architecture**: Built strictly with semantic HTML5, modern CSS3, and Vanilla JavaScript—no bulky frameworks, npm build steps, or backend dependencies needed.
- **Compulsory Sticky Top Navigation Bar**:
  - Brand identity on the left with a subtle glowing status indicator.
  - Desktop navigation links with scroll-spy active state highlighting.
  - Mobile hamburger drawer menu with smooth transition, focus management, and touch-friendly targets.
- **Polished Modern UI/UX**:
  - Dark slate glassmorphism theme with vibrant indigo, cyan, and emerald accents.
  - Google Fonts typography (`Plus Jakarta Sans` & `JetBrains Mono`).
  - Subtle micro-animations, card hover transforms, and IntersectionObserver scroll reveals.
- **Fully Responsive**:
  - Tested across standard desktop (1440px), laptop (1024px), tablet (768px), and mobile (390px / iPhone SE / Mini) viewports.
  - Zero horizontal overflow.
- **Accessible & SEO Ready**:
  - Full Open Graph and Twitter card meta tags.
  - Semantic HTML structure (`header`, `nav`, `main`, `section`, `article`, `footer`).
  - Keyboard accessible with skip-to-content link and visible focus indicators.
- **Interactive Bonus (CGPA & SGPA Calculator Live Demo)**:
  - An interactive modal tool demonstrating the LPU grading scale ($O=10, A+=9, A=8, B+=7, B=6, C+=5, C=4, F=0$) with dynamic subject management and LocalStorage persistence.

---

## 🛠️ Technology Stack

- **Markup**: HTML5 (Semantic & Accessible)
- **Styling**: CSS3 (Custom properties, Flexbox, CSS Grid, Glassmorphism, Fluid typography)
- **Scripting**: Vanilla JavaScript (ES6+, DOM APIs, IntersectionObserver, LocalStorage)
- **Icons & Graphics**: Pure SVG Vector Art & UI Icons
- **Fonts**: Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`)

---

## 📂 Project Structure

```text
Gargi-Portfolio/
│
├── index.html                  # Main portfolio webpage
├── style.css                   # Core stylesheet & design system
├── script.js                   # Navigation, scroll-spy, drawer & interactive demo logic
├── README.md                   # Documentation & deployment guide
│
├── assets/
│   ├── images/
│   │   ├── hero-developer.svg  # Custom modern tech hero illustration
│   │   ├── project-student.svg # Student Result Predictor graphic
│   │   └── project-cgpa.svg    # CGPA & SGPA Calculator graphic
│   └── icons/
│
└── resume/
    └── Gargi-Singh-CV.pdf      # Resume file location (ready for your PDF)
```

---

## 📑 Portfolio Sections

1. **Top Navigation Bar**: Compulsory sticky header with brand name and links to all sections.
2. **Hero Section**: Headline, tagline (*"Building with Code, Data & AI."*), introduction, primary CTAs (*"View My Projects"*, *"Download CV"*), social profile icons, and developer visual.
3. **About Me**: Professional introduction, engineering goals, and interactive cards for Areas of Interest (*Machine Learning, Software Development, Web Development, Data & Analytics, Problem Solving*).
4. **Skills**: Categorized skill cards with icons (*Programming, Machine Learning & Data, Web Development, Tools & Environments*).
5. **Education**: Lovely Professional University (LPU) Bachelor of Technology in Computer Science Engineering card with placeholders for CGPA and graduation years.
6. **Projects**:
   - **Student Result Predictor**: Machine learning performance regression application (Python, Pandas, Scikit-learn).
   - **CGPA & SGPA Calculator**: Semester GPA & cumulative CGPA web utility with interactive live demo.
7. **Achievements**:
   - Hackathon Participation (LPU)
   - Community Development Project (Menstrual Hygiene NGO Initiative)
   - LPG Gas Leakage Detection Simulator
8. **Certifications**: Professional placeholder cards for adding verified course credentials.
9. **Contact Section ("Let's Connect")**: Contact details and a client-side contact form with mailto handling.
10. **Footer**: Copyright, technology attribution, and social profile links.

---

## 🚀 How to Run Locally

Because this project is built with vanilla web technologies, you can run it using any of the following simple methods:

### Method 1: Using Python Built-in Server (Recommended)
Open your terminal in this folder and run:
```bash
python -m http.server 8000
```
Then open your browser and navigate to:
```
http://localhost:8000
```

### Method 2: Using VS Code Live Server Extension
1. Open the project folder in VS Code.
2. Right-click on `index.html`.
3. Select **"Open with Live Server"**.

### Method 3: Direct Browser Open
Simply double-click the `index.html` file in your file explorer to open it in any web browser.

---

## ✏️ How to Customize & Replace Placeholders

Search for the following placeholders in [index.html](file:///c:/Users/singh/OneDrive/Desktop/NEW%20PORTFOLIO/index.html) and replace them with your actual details:

| Placeholder | Where to Replace | Description |
| :--- | :--- | :--- |
| `GITHUB_URL` | `index.html`, `script.js` | Your GitHub profile URL (e.g. `https://github.com/your-username`) |
| `LINKEDIN_URL` | `index.html` | Your LinkedIn profile URL (e.g. `https://linkedin.com/in/your-profile`) |
| `EMAIL_ADDRESS` | `index.html`, `script.js` | Your email address (e.g. `gargi.singh@example.com`) |
| `STUDENT_RESULT_GITHUB_URL` | `index.html` | GitHub repository link for the Student Result Predictor project |
| `CGPA_GITHUB_URL` | `index.html` | GitHub repository link for the CGPA Calculator project |
| `CGPA_LIVE_DEMO_URL` | `index.html` | Live demo URL if hosted separately (or use the built-in modal) |
| `[ADD CGPA]` | `index.html` (Education Section) | Your current university CGPA (e.g. `8.85`) |
| `[START_YEAR]` | `index.html` (Education Section) | Your degree starting year (e.g. `2023`) |
| `[GRADUATION_YEAR]` | `index.html` (Education Section) | Expected graduation year (e.g. `2027`) |
| `[ADD ISSUING ORGANIZATION]` | `index.html` (Certifications) | Organization name (e.g. `Coursera`, `Google`, `DeepLearning.AI`) |
| `[YEAR]` | `index.html` (Certifications) | Certification completion year (e.g. `2025`) |

---

## 📄 Where to Put Your CV / Resume

1. Place your resume PDF in the `resume/` directory.
2. Name the file exactly:
   ```
   resume/Gargi-Singh-CV.pdf
   ```
3. The **"Download CV"** button in the hero section is already linked to `resume/Gargi-Singh-CV.pdf`. When a visitor clicks the button, it will automatically download or view your resume.

---

## 🌐 How to Deploy for Free

### Option 1: Deploying with GitHub Pages

1. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Personal portfolio website for Gargi Singh"
   ```

2. **Create a GitHub Repository**:
   - Go to [GitHub.com](https://github.com) and click **New Repository**.
   - Name it `gargi-portfolio` or `username.github.io`.
   - Leave it public.

3. **Push your code**:
   ```bash
   git remote add origin https://github.com/<YOUR_USERNAME>/gargi-portfolio.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Click **Settings** > **Pages** (in the left sidebar).
   - Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
   - Select the `main` branch and `/ (root)` folder, then click **Save**.
   - In 1–2 minutes, your website will be live at `https://<YOUR_USERNAME>.github.io/gargi-portfolio/`!

### Option 2: Deploying with Netlify or Vercel
- Drag and drop this folder directly into [Netlify Drop](https://app.netlify.com/drop) or import the GitHub repository into [Vercel](https://vercel.com) for instant global deployment.

---

## 🔮 Future Improvements & Expansion Ideas

- Add a light/dark theme switch toggle.
- Add dynamic blog / technical notes section using Markdown.
- Add live GitHub API repository stats / recent commit widgets.
- Add downloadable PDF certificates for the certification cards.

---

## 📜 License
This project is open source and available under the [MIT License](LICENSE).
