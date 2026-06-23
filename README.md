# Jarif Ahmed — Portfolio Website

A responsive personal portfolio for **Jarif Ahmed** — Cybersecurity & Network Security Specialist, Computer Science educator, and academic researcher. Built as a single static page with plain HTML, CSS, and JavaScript, so it deploys directly to **GitHub Pages** with no build step.

## Design direction

The visual language pairs a dark "terminal/network" register (deep navy, signal-cyan accents, monospace telemetry labels) with a warm paper register for academic content (serif headlines, generous reading type), alternating section by section. The hero's animated typed line and faint node-graph echo the cybersecurity + network-security identity; the same connecting-line motif reappears as a quiet divider between sections.

## Project structure

```
.
├── index.html          # All page content & sections
├── css/
│   └── style.css       # Design tokens + all styling
├── js/
│   └── script.js       # Nav, scroll reveal, skill bars, hero typing, contact form
├── assets/
│   ├── favicon.svg
│   └── Jarif_Ahmed_CV.pdf   # ← add your real CV here (see below)
└── README.md
```

## Before you publish — replace these placeholders

| Where | What to do |
|---|---|
| **Awards section** (`#awards`) | The two award cards use generated placeholder graphics labeled "PICTURE 2" / "PICTURE 3". Replace each `<svg>...</svg>` block inside `.award-media` with `<img src="assets/award-1.jpg" alt="...">` once you add your real award photos to `/assets`. |
| **CV download** | Add your actual CV as `assets/Jarif_Ahmed_CV.pdf`. The "Download CV" button in the Research section already links to that path. |
| **Email** | Replace `jarif.ahmed@example.com` in `index.html` (Contact section) and `js/script.js` with your real email address. |
| **LinkedIn** | Replace the `href="#"` on the LinkedIn link in the Contact section with your real profile URL. |
| **Research & Events entries** | Each item is marked `(Add citation / DOI)` or `(Add event details)` — swap in your real publications, venues, and event details. |
| **GitHub links on Projects** | Replace the `href="#"` placeholders on each project card with your real repo URLs. |

## Making the contact form actually receive messages

GitHub Pages only serves static files — there's no server to process form submissions. Right now the form opens the visitor's email client with the message pre-filled (via `mailto:`), which works with zero setup.

If you'd rather collect submissions directly on the site, connect the form to a free static-form service:

1. **[Formspree](https://formspree.io)** — create a form, then change the `<form>` tag to:
   ```html
   <form action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
   and remove the `mailto:` handling in `script.js`.
2. **[EmailJS](https://www.emailjs.com)** — lets you send mail directly from JavaScript without a backend; follow their quick-start to swap in your service/template IDs inside `script.js`.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `jarif-ahmed-portfolio`).
2. Push this project to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder, then **Save**.
5. After a minute or two, your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO/
   ```
6. (Optional) To use a custom domain, add a `CNAME` file at the project root containing your domain, and configure DNS per [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Local preview

No build tools needed — just open `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (disables scroll/typing animations for users who request reduced motion).
- All interactive elements have visible keyboard focus states.
- Semantic HTML headings and a single `<h1>` per page for SEO and screen readers.
- Fonts load from Google Fonts with `preconnect` for performance; swap in self-hosted fonts if you need to avoid third-party requests.
