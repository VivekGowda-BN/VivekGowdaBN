# Portfolio checkpoint

**Last task:** Featured SwarHub, refreshed the résumé, adjusted desktop
sizing and connected the contact form to email. See `AGENTS.md` for setup.

- `graphify query "Projects" --depth 1`: SwarHub is first, Quantum second.
  The screenshot is from the Swarhub repository's `docs/images/swarhub-home.png`.
  Both résumé links serve `public/assets/Resume.pdf`.
- `graphify query "Hero Header" --depth 1`: the portrait and name scale
  with the viewport. Check `Hero.css` alongside the header animation.
- `graphify query "Contact POST" --depth 1`: `src/components/Contact.jsx`
  submits to `api/contact.js` on Vercel. FormSubmit can deliver before it
  responds. Do not automatically retry a timeout.

**Checks:** `npm test` covers the contact API with mocked delivery. Chrome
checks covered the hero, project drawer, form states and résumé links at
320–2560px widths. A Vercel preview submission reached the owner's inbox.

## Remaining observation

- `graphify explain App.jsx` → `src/App.jsx`: check smooth scrolling on
  remount. The effect destroys Lenis but leaves its GSAP ticker callback
  registered, and asynchronous initialization can outlive cleanup.
