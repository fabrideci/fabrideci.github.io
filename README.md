# fabriziodecicco.dev

Fabrizio De Cicco, IoT Infrastructure Architect & Lead DevOps Engineer.

**Live site: [fabriziodecicco.dev](https://fabriziodecicco.dev)**

One page drawn as a nautical chart. The opening scrolls down a river past three
career stations to its source, Fonte; the same current then runs down the margin
of the page to Contact.

Static HTML, CSS and JavaScript. No framework, build step, runtime dependencies,
analytics or cookies. Every asset, fonts included, loads from the site's own origin.

## Structure

```text
index.html     # English copy, semantics, metadata
styles.css     # tokens, layout, reduced-motion and short-screen layouts
main.js        # Italian copy, the drawings, the click wave, navigation
assets/        # CV, social image, icons
assets/fonts/  # Bricolage Grotesque, Instrument Sans, JetBrains Mono, with their licenses
tests/         # static checks on copy, links and assets
```

## Behaviour

- **Languages.** The English in `index.html` is the source. Italian lives in the `IT`
  dictionary in `main.js`, matched by `data-i18n` keys; a missing key falls back to
  English. The choice is kept in `localStorage` under `lang`.
- **Text on the drawings** goes through `T(key, english)`, so it follows the language too.
- **Phones.** Under 861px a section line under the header replaces the nav links. A
  phone held sideways, or a very short screen, scrolls the copy past a pinned chart.
- **Click wave.** A click, or a tap, on empty page sends a wave through every stream and
  block of text. A swipe never does.
- **Reduced motion.** Every drawing is a single still frame and nothing moves. The same
  still layout is what loads without JavaScript.

## Run locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. There is nothing to install or build.

## Test

```bash
node --test
```
