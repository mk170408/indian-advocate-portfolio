# Indian Advocate & Lawyer Multi-Page Portfolio Website

A responsive, elegant, multi-page static portfolio website built for an Indian Advocate, independent legal practitioner, or law chamber using **HTML5, CSS3, Vanilla JavaScript, Bootstrap 5.3, Bootstrap Icons, and Google Fonts**.

No backend, build step, or JavaScript framework is required — ready for direct editing in VS Code, pushing to GitHub, and deploying on Vercel.

---

## Pages Included (8 Pages)

| File | Purpose |
| :--- | :--- |
| `index.html` | Homepage with hero section, compliance notice, advocate intro, practice overview, why choose us, editable milestones, and CTA |
| `about.html` | Advocate profile placeholder, biography, educational qualifications, Bar Council enrolment placeholder, values, and approach |
| `practice-areas.html` | All 12 legal practice areas rendered dynamically from `js/config.js` with interactive detail modals and pre-filled consultation links |
| `services.html` | 10 professional legal services with descriptions, icons, engagement workflow, and direct contact links |
| `insights.html` | Educational legal guides with JavaScript category filtering and Bootstrap reader modals (clearly labeled educational only) |
| `faq.html` | Interactive Bootstrap Accordion covering 7 common consultation questions plus legal disclaimer |
| `contact.html` | Validated consultation enquiry form (EmailJS-ready), contact placeholders, WhatsApp link, LinkedIn link, and Google Maps placeholder |
| `disclaimer.html` | Dedicated Legal Disclaimer and Bar Council of India conduct notice |

---

## Folder Structure

```text
advocate-portfolio/
├── index.html
├── about.html
├── practice-areas.html
├── services.html
├── insights.html
├── faq.html
├── contact.html
├── disclaimer.html
├── css/
│   └── style.css
├── js/
│   ├── config.js       # Centralized editable details, practice areas & insights
│   └── script.js       # Interactivity, filters, modals, validation & hydration
├── assets/
│   ├── images/         # Optimized legal-themed photography
│   ├── icons/          # SVG brand emblem and favicon
│   └── documents/      # Optional downloadable PDFs (e.g., checklists)
├── README.md
└── .gitignore
```

---

## 1. How to Open in VS Code

1. Download or clone this repository to your computer.
2. Open **Visual Studio Code**.
3. Go to **File → Open Folder…** and select the `advocate-portfolio` folder.
4. Recommended extension: **Live Server** (by Ritwick Dey) for instant browser reload while editing.

---

## 2. How to Run Locally

Choose any one of these methods:

- **Option A (VS Code Live Server):** Right-click `index.html` and choose **Open with Live Server**.
- **Option B (Python built-in server):**
  ```bash
  cd advocate-portfolio
  python3 -m http.server 5500
  ```
  Then open `http://localhost:5500` in your browser.
- **Option C (Node `serve`):**
  ```bash
  npx serve .
  ```

> **Tip:** Always preview over `http://localhost` rather than `file://` so query parameters (such as pre-selecting a service on `contact.html?service=...`) and embeds behave identically to live hosting.

---

## 3. How to Edit Advocate Details

Most shared fields are centralized in **`js/config.js`** so editing one file updates all 8 pages automatically:

1. Open `js/config.js`.
2. Update:
   - `brandName` — Advocate full name
   - `brandSubtitle` — Title (e.g., `Advocate & Legal Counsel`)
   - `firmShortName` — Chamber / practice name
   - `barCouncilPlaceholder` — Verified State Bar Council enrolment number
   - `courtJurisdictionPlaceholder` — Courts/tribunals where you practice
   - `establishedPlaceholder` — Year of enrolment
   - `designerCredit` — Footer credit name and LinkedIn URL
3. Also update the biography, education, experience, and specialization placeholders directly inside `about.html`, and the milestone cards in `index.html`.
4. Update the `<title>` and `<meta name="description">` tags in each HTML file for SEO.

> **Professional Compliance Reminder:** Replace every `[bracketed placeholder]` with verified facts only. Never add fabricated qualifications, enrolment numbers, outcomes, judgments, or testimonials. Review all copy for compliance with applicable Bar Council of India and State Bar Council rules.

---

## 4. How to Change Images

All images live in `assets/images/`:

| Filename | Where It Is Used |
| :--- | :--- |
| `hero-chambers.jpg` | Homepage hero frame & Insights banner |
| `advocate-profile.jpg` | Advocate profile photo placeholder on `index.html` and `about.html` |
| `courtroom-architecture.jpg` | Court heritage showcase & banners |
| `legal-library.jpg` | About/FAQ banners & Services editorial card |
| `legal-drafting.jpg` | Services/Contact banners & Insights card |

To replace any image:
1. Save your new image (JPG/WebP recommended, under ~300 KB for fast mobile load).
2. Overwrite the file in `assets/images/` using the exact same filename — or update the `src` path in the relevant HTML file / `js/config.js`.
3. To replace the logo emblem, swap `assets/icons/logo-emblem.svg` and `assets/icons/favicon.svg`.

---

## 5. How to Edit Practice Areas & Legal Insights

- **Practice Areas (`practice-areas.html`):** Edit the `practiceAreas` array in `js/config.js`. Each item supports `id`, `title`, `icon` (any Bootstrap Icon class like `bi-bank2`), `category`, `summary`, `assistance` (bullet array), and `details` (modal paragraph).
- **Legal Services (`services.html`):** Edit the cards directly inside `services.html`.
- **Legal Insights (`insights.html`):** Edit the `insights` array in `js/config.js`. Category filter buttons are generated automatically from each article's `category` field. Keep articles clearly marked as educational content, not legal advice.

---

## 6. How to Change Contact Details & Connect the Form

1. Open `js/config.js` and update:
   - `phoneDisplay` and `phoneHref`
   - `emailDisplay` and `emailHref`
   - `whatsappNumber` (digits only with country code, e.g., `919876543210`)
   - `whatsappMessage`
   - `officeAddress` and `officeHours`
   - `advocateLinkedIn`
   - `googleMapsEmbedUrl` (paste the `src="..."` URL from Google Maps → Share → Embed a map)
2. **Optional EmailJS Live Form Delivery:**
   By default, the contact form validates user input and **honestly notifies the visitor** that no email backend is connected yet (it does *not* falsely claim the message was sent).
   To enable real email delivery:
   - Create a free account at [emailjs.com](https://www.emailjs.com/).
   - Create an email service and template with fields: `full_name`, `email`, `phone`, `legal_service`, `preferred_date`, `case_description`.
   - Uncomment the EmailJS `<script>` tag near the bottom of `contact.html`.
   - In `js/config.js`, set `emailJS.enabled: true` and fill in your `publicKey`, `serviceId`, and `templateId`.

---

## 7. How to Upload to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new) (e.g., `advocate-portfolio`).
2. In your terminal inside the `advocate-portfolio` folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: multi-page Indian advocate portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/advocate-portfolio.git
   git push -u origin main
   ```

---

## 8. How to Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com/) using your GitHub account.
2. Click **Add New → Project**.
3. Import your `advocate-portfolio` GitHub repository.
4. Keep the default static settings:
   - **Framework Preset:** `Other`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** *(leave empty / `.`)*
5. Click **Deploy**.
6. Every future push to `main` automatically redeploys the live site.

---

## Credits

Designed & Developed By [Manushri Kale](https://www.linkedin.com/in/manushri-kale-653404357?utm_source=share_via&utm_content=profile&utm_medium=member_android)
