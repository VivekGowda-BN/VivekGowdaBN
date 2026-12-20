# Portfolio checkpoint

**Last task:** Updated the phone layout below 600px. The browser tab title
is now `Vivek Gowda BN` at every size. See `AGENTS.md` for setup.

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
