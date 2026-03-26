# AI Superpowers — Cinematic Browser Presentation

A premium, cinematic static web presentation for a live team talk about AI transformation, AI/agent superpowers, emerging threats, and Microsoft 365 E7 as the protection/governance layer. Designed as a keynote-style experience — not a slide deck — with held animation states for narration and an optional presenter notes overlay.

## Run Locally

No build step needed. Any static file server works:

```bash
# Option 1 — Python (built-in on macOS/Linux)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — Node one-liner (if you have npx)
npx serve .

# Option 3 — just open the file directly
open index.html
```

## Deploy Free (GitHub Pages)

1. Push this folder to a GitHub repo.
2. Go to **Settings → Pages → Source → Deploy from branch** → select `main` and `/` (root).
3. Your site will be live at `https://<user>.github.io/<repo>/`.

## Presenting

| Key | Action |
|-----|--------|
| `→` / `Space` / `PageDown` / Click | Next scene |
| `←` / `PageUp` / `Backspace` | Previous scene |
| `Home` | First scene |
| `End` | Last scene |
| `F` | Toggle fullscreen |
| `N` | Toggle presenter notes overlay |
| `Esc` | Exit fullscreen |
| Swipe left/right | Next/previous (touch) |

A keyboard hint appears on load and auto-fades after a few seconds.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Presentation markup (8 scenes) |
| `styles.css` | Visual design, animations, layout |
| `script.js` | Navigation engine, particle canvas, staged animations |
| `SPEAKER-NOTES.md` | What to say on each scene (~3.5 min) |
| `README.md` | This file |

## Story Arc

1. **Hook** — Everyone just got superpowers
2. **Old World** — Manual, repetitive knowledge work
3. **Individual AI** — Copilot/agents transform one person (10x)
4. **Org Transform** — Multiply across the entire organisation
5. **Shadow Side** — New capabilities = new attack surfaces
6. **Attackers** — AI empowers adversaries too
7. **Microsoft 365 E7** — The confidence layer (Protect, Detect, Respond, Govern)
8. **Future** — Move fast, stay trusted — together

## License

Zero paid dependencies. All code is original. Free to use internally.
