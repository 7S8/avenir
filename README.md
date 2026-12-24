# AVENIR

Website of AVENIR, an international opportunities platform for young people. Russian and English.

It is a plain static site: no build step, no dependencies to install. Open `index.html` in a browser to see it.

## Edit the site

All text and lists are in [`js/content.js`](js/content.js), in both languages. The notes at the top of that file explain how to add:

- "What we offer" cards
- opportunities (the type and country filters fill themselves and show up once there are two or more choices)
- projects
- cities on the globe
- social media links

Colours and layout are in `css/style.css`.

## Put it online with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. After a minute or two the site is at `https://7s8.github.io/avenir/`.

To use your own domain, enter it under **Custom domain** on the same page.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure |
| `js/content.js` | All text, opportunities, projects and links |
| `js/main.js` | Language switch, filters, checklists, cities |
| `js/globe.js`, `js/earth.js` | The night Earth and its light map |
| `js/symbols.js` | Symbols that light up under the cursor or a finger, in sections marked `data-symbols`, and the small "avenir" on a click |
| `js/scenes.js` | Moving dotted pictures on the ecosystem steps |
| `js/art.js`, `js/land.js`, `js/logo.js` | Dotted pictures, map shape, logo and icons |
| `assets/` | Logo files and favicon |

## Credits

City lights: NASA Earth Observatory. Land shapes: Natural Earth. Social icons: Simple Icons. Fonts: Roboto Flex and Geist, from Google Fonts.
