# AVENIR

Website of AVENIR, a digital ecosystem for young people. English and Russian.

It is a plain static site: no build step, no dependencies to install. Open `index.html` in a browser to see it.

## Edit the site

All text and lists are in [`js/content.js`](js/content.js), in both languages. The notes at the top of that file explain how to add:

- products (SPACE, PULSE, VISION)
- opportunities in SPACE (sorted by deadline; an item disappears the day after its deadline, so add new ones from time to time)
- projects
- cities on the globe
- social media links and the contact email
- the Privacy Policy and Terms of Use

Colours and layout are in `css/style.css`.

After changing any file in `css` or `js`, raise the number after every `?v=` in all four `.html` files (all to the same new number). Browsers keep old files for a while, and the new number makes them load the fresh ones.

## Put it online with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. After a minute or two the site is at `https://7s8.github.io/avenir/`.

To use your own domain, enter it under **Custom domain** on the same page.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `space.html` | SPACE: opportunities, filters, saved items, application tracker |
| `privacy.html`, `terms.html` | Legal pages |
| `js/content.js` | All text, opportunities, projects and links |
| `js/main.js` | Fills every page, language switch, checklists, cities |
| `js/space.js` | Catalogue, filters, saved items and tracker (kept in the visitor's browser) |
| `js/globe.js`, `js/earth.js` | The night Earth and its light map |
| `js/symbols.js` | Small "avenir" letters that light up under the cursor or a finger, in sections marked `data-symbols`, and the big AVENIR sign in the footer |
| `js/scenes.js` | Moving dotted pictures on the product steps |
| `js/art.js`, `js/land.js`, `js/logo.js` | Dotted pictures, map shape, logo and icons |
| `assets/` | Logo files and favicon |

## Credits

City lights: NASA Earth Observatory. Land shapes: Natural Earth. Social icons: Simple Icons. Fonts: Roboto Flex and Geist, from Google Fonts.
