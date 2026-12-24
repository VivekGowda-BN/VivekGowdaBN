<h1 align="center">Vivek Gowda BN · Portfolio</h1>

<p align="center">
  <a href="https://vivekgowdabn.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-2A4093?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"></a>
  &nbsp;
  <a href="public/assets/Resume.pdf"><img src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-24292F?style=for-the-badge&logo=readme&logoColor=white" alt="Résumé"></a>
</p>

**My portfolio brings together my software projects, internship and freelance work, photography, and résumé.** I built it as a single page with scroll animations, interactive project previews, and a contact form.

[![Preview of Vivek Gowda BN’s portfolio](public/assets/readme-preview.jpg.png)](https://vivekgowdabn.vercel.app/)

## About me

I’m Vivek, an engineering student at RV University in Bengaluru. I’m majoring in AI and Data Science with a minor in Financial Economics.

I like solving algorithm problems and designing interfaces. During my internship at Goodwinsun, I worked on SangitHub, a platform where musicians can keep track of different versions of a song. As a freelancer, I build websites and integrate AI features into them.

I’ve played competitive volleyball and I’m a big Formula 1 fan. When I want to slow down, I pick up my camera and look for details I’d otherwise miss.

## Selected work

On the [live portfolio](https://vivekgowdabn.vercel.app/#work), hover over a project or select its title to see a screenshot, the tools I used, and links to the code or demo.

| Project | What you can do | Links |
| --- | --- | --- |
| **SwarHub** | Record a riff, try a new chorus on a separate branch, and compare both takes in the browser. | [Demo](https://swarhub.vercel.app/) · [Code](https://github.com/VivekGowda-BN/Swarhub) |
| **Quantum** | Find study materials and updates from RV University’s Physics and Quantum Computing Club. Faculty can publish content through a dedicated portal. | [Code](https://github.com/VivekGowda-BN/Quantum) |
| **MCPcop** | Check MCP servers and plugins for security risks, choose skills for a coding task, and estimate token usage. | [Demo](https://mcpcop.vercel.app/) · [Code](https://github.com/VivekGowda-BN/mcpcop) |
| **Portfolio** | Browse my work, flip the experience cards to read about my contributions, and [get in touch](https://vivekgowdabn.vercel.app/#contact). | [Demo](https://vivekgowdabn.vercel.app/) · [Code](src/App.jsx) |

## Tech stack

| Layer | Tools | How the portfolio uses them |
| --- | --- | --- |
| Interface | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/react-dark.svg" width="32" alt="React" title="React"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/javascript.svg" width="32" alt="JavaScript" title="JavaScript"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/css.svg" width="32" alt="CSS" title="CSS"> | Render the page, handle project selection, and adapt the layout to phones and desktops. |
| Motion | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/gsap-dark.svg" width="32" alt="GSAP" title="GSAP"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/framer-dark.svg" width="32" alt="Framer Motion" title="Framer Motion"> | Move my name into the header as you scroll, reveal text, and animate the tilt and flip of experience cards. |
| Build | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/vite-dark.svg" width="32" alt="Vite" title="Vite"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/npm-dark.svg" width="32" alt="npm" title="npm"> | Install dependencies, run the development server, and bundle the site for production. |
| Runtime and hosting | <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/nodejs-dark.svg" width="32" alt="Node.js" title="Node.js"> <img src="https://raw.githubusercontent.com/LelouchFR/skill-icons/main/assets/vercel-dark.svg" width="32" alt="Vercel" title="Vercel"> | Run the tests, serve the built site, and handle contact requests at `/api/contact`. |

## Project structure

```text
api/
└── contact.js               Contact form validation and email delivery
public/
├── assets/                  Portraits, project screenshots, video, and résumé
├── robots.txt               Crawler instructions
└── sitemap.xml              Canonical portfolio URL
scripts/
└── portfolio-html.js        Renders the portfolio into HTML at build time
src/
├── components/              Components and their matching stylesheets
│   ├── Header.jsx           Animated name, navigation, and résumé link
│   ├── Hero.jsx             Portrait and photo trail
│   ├── CircularText.jsx     Rotating scroll indicator
│   ├── About.jsx            Biography and photo trail
│   ├── DetailsBridge.jsx    Scroll transition into Selected Work
│   ├── Projects.jsx         Project data, previews, and links
│   ├── Experience.jsx       Internship and freelance work
│   ├── TiltedCard.jsx       Interactive experience cards
│   ├── AccordionGallery.jsx Achievement gallery
│   ├── Contact.jsx          Contact form and email fallback
│   └── Footer.jsx           Social links, local time, and résumé
├── App.jsx                  Page layout and smooth scrolling
├── index.css                Global typography, colors, and layout
└── main.jsx                 Browser entry point
test/
├── contact.test.js          Form validation and delivery tests
└── seo.test.js              Metadata, sitemap, and rendered HTML tests
index.html                   Page metadata and structured profile data
vercel.json                  Redirect from /index.html to /
vite.config.js               Development and production build configuration
```

## Run locally

Install Node.js 22.12 or later and npm, then run:

```sh
git clone https://github.com/VivekGowda-BN/VivekGowdaBN.git
cd VivekGowdaBN
npm ci
npm run dev
```

Open the URL printed in the terminal, usually `http://localhost:5173`. You can browse the portfolio without setting any environment variables.

### Contact form

To run the frontend and `/api/contact` together, use `vercel dev` with the Vercel CLI in place of `npm run dev`. Both `npm run dev` and `npm run preview` serve only the frontend.

The [contact form](src/components/Contact.jsx) sends a JSON request to the [server function](api/contact.js). The function checks the request origin and form fields, then forwards valid messages to a fixed inbox through FormSubmit. If delivery is uncertain, the visitor can open a prefilled email draft.

**For a fork:** Change `site` and `inbox` in `api/contact.js`, update the email links in `Contact.jsx` and `Footer.jsx`, and activate FormSubmit for your own inbox before accepting messages.

## Updating the portfolio

| To change | Edit |
| --- | --- |
| Biography and photos | Update `P1_WORDS`, `P2_WORDS`, and `TRAIL_IMAGES` in [About.jsx](src/components/About.jsx). |
| Featured projects | Edit the `PROJECTS` array in [Projects.jsx](src/components/Projects.jsx). Add screenshots to [public/assets](public/assets) and reference them as `/assets/filename.webp`. |
| Experience cards | Update `EXPERIENCES` in [Experience.jsx](src/components/Experience.jsx). Each entry supplies the role, dates, image, and contributions. |
| Résumé | Replace [Resume.pdf](public/assets/Resume.pdf) with the same filename to update the header, footer, and README links together. |

## Development checks

| Command | What it does |
| --- | --- |
| `npm run lint` | Checks the source for lint errors. |
| `npm test` | Tests the contact API with simulated email delivery and checks the initial HTML, profile metadata, and sitemap. |
| `npm run build` | Generates the production site in `dist/`. |
| `npm run preview` | Serves the latest production build locally. |

## Deployment

Import the repository into Vercel with the repository root as the project directory. Use `npm run build` as the build command and `dist` as the output directory. Vercel serves the static site and runs `api/contact.js` as a function.

During the build, [portfolio-html.js](scripts/portfolio-html.js) renders the page into `index.html` so the bio, projects, and links are available before JavaScript loads. In the browser, [main.jsx](src/main.jsx) attaches the interactive controls to that HTML.

If you deploy to a different domain, update the canonical URL and profile metadata in [index.html](index.html), the URLs in [robots.txt](public/robots.txt) and [sitemap.xml](public/sitemap.xml), and the expected address in [seo.test.js](test/seo.test.js).
