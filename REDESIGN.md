# Portfolio redesign (static)

This branch ships a full visual redesign of the personal site as a static page.

## What's here
- Dark editorial layout (Instrument Serif + DM Sans)
- Amber accent, mobile-first
- Sections: Hero, About, Work, Skills, Journey, Contact
- Uses existing `images/profile.jpg`

## Preview locally
```bash
# from repo root on this branch
python3 -m http.server 8080
# open http://localhost:8080
```

## Note
This replaces the Vite entry `index.html` on the `redesign` branch only.
`main` still has the full React + chatbot stack.

To merge: review this branch, then either adopt the static site or port the design tokens/layout into the React app.
