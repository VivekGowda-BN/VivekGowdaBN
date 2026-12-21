# Portfolio checkpoint

**Last task:** Added the Google Search Console ownership tag to the static
head via Vercel production configuration. Keep `GOOGLE_SITE_VERIFICATION`
set after verification. Use `graphify explain portfolio-html.js`.

## Search visibility

`graphify query "App Header" --depth 1` locates the page and name heading.
`scripts/portfolio-html.js` renders the React tree at build time and
`src/main.jsx` hydrates it. Keep `index.html`, `public/robots.txt` and
`public/sitemap.xml` aligned with `https://vivekgowdabn.vercel.app/`.

`npm test` covers the sitemap, profile metadata and rendered content.
Chrome checks covered 320–1920px and a JavaScript-disabled visit. Vercel
generates the IndexNow verification file at build time. Google Search
Console requires access to the owner's verified URL-prefix property.

## Experience

Both Experience card backs use the Selected Work blue
(`#2A4093`). On narrow phones the cards grow to fit the text.

`graphify query "About TiltedCard" --depth 1` locates the paragraph and card
markup. See `TiltedCard.css` for the back face and mobile sizing. Verified
both flips and returns in Chrome at 320, 390, 768, 1024 and 1440px.

## Selected Work

MCPcop replaced SHAADI.MATH in slot 03 of Selected Work.
`graphify query "Projects" --depth 1` locates the list in `Projects.jsx`.
`public/assets/mcpcop-home.webp` comes from `docs/images/home.webp` in
the MCPcop README. The project link opens GitHub; Live and the screenshot
open the deployed app. The drawer styles and behavior are unchanged.

## Résumé

`graphify query "Header Footer" --depth 1` locates both links to the same PDF.
It lists SwarHub, Quantum, ML-NIDS, MCPcop and the portfolio. SangitHub is under
GoodWinsun experience. The site's Selected Projects list is independent.

**Checks:** Confirmed a single page, selectable text, eight links, project
order and safe margins. For ML-NIDS, check the repository's preprocessing
report and implementation as well as its older README.

## Phone layout

The phone layout applies below 600px. The browser tab title is
`Vivek Gowda BN` at every size. See `AGENTS.md` for setup.

- `graphify query "Hero Header" --depth 1`: `Hero.css` stacks the role and
  location below the animated name. `Header.css` reserves space for the links
  when the name docks on phones narrower than 370px.
- `graphify explain About.jsx`: `About.css` places the label and heading
  above the portrait, followed by the paragraphs.
- `graphify query "Projects" --depth 1`: `Projects.css` centers each drawer,
  its actions and screenshot. Check both the open and closed states.

**Checks:** Compared Chrome layouts at 12 widths from 320px to 1920px.
The measured hero, About and project layout was unchanged at 600px and up.
Checked the docked name separately at six widths from 320px to 390px.

## Earlier work

- `graphify query "Projects" --depth 1`: SwarHub is first, Quantum second.
  The screenshot is from the Swarhub repository's `docs/images/swarhub-home.png`.
  Both résumé links serve `public/assets/Resume.pdf`.
- `graphify query "Hero Header" --depth 1`: the portrait and name scale
  with the viewport. Check `Hero.css` alongside the header animation.
- `graphify query "Contact POST" --depth 1`: `src/components/Contact.jsx`
  submits to `api/contact.js` on Vercel. FormSubmit can deliver before it
  responds. Do not automatically retry a timeout.

`npm test` covers the contact API with mocked delivery. A Vercel preview
submission reached the owner's inbox.

## Remaining observation

- `graphify explain App.jsx` → `src/App.jsx`: check smooth scrolling on
  remount. The effect destroys Lenis but leaves its GSAP ticker callback
  registered, and asynchronous initialization can outlive cleanup.
