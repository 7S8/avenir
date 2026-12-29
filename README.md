# AVENIR

Website of AVENIR, a digital ecosystem for young people. English and Russian.

It is a plain static site: no build step, no dependencies to install. Open `index.html` in a browser to see it.

## Edit the site

All text and lists are in [`js/content.js`](js/content.js), in both languages. The notes at the top of that file explain how to add:

- products (SPACE, PULSE, VISION)
- opportunities in SPACE (sorted by deadline; an item disappears the day after its deadline, so add new ones from time to time)
- projects
- cities on the globe (a city is shown only after `active: true` is added to it, when its chapter really works)
- the six cards about what a visitor can do (`gains`); `status` says what already works
- social media links and the contact email (a network without an address is not shown on the site)
- the pages About, PULSE, VISION, Chapters, Partnerships and Contact
- people for the Team section, only with their permission
- the Privacy Policy, Terms of Use and Community Guidelines
- the address and public key of the accounts database (see below)

Colours and layout are in `css/style.css`.

After changing any file in `css` or `js`, raise the number after every `?v=` in all `.html` files (all to the same new number). Browsers keep old files for a while, and the new number makes them load the fresh ones.

## Put it online with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. After a minute or two the site is at `https://7s8.github.io/avenir/`.

To use your own domain, enter it under **Custom domain** on the same page.

## Accounts (Supabase)

The database is the Supabase project **AVENIR** (Frankfurt). While `accounts.open` in `js/content.js` is `false`, visitors see "Accounts open soon" and nothing is sent anywhere. The team can try accounts at `account.html?try`; `account.html?try=off` leaves the test.

What has to be ready before accounts open (steps 1, 2 and 5 are done):

1. Create a [Supabase](https://supabase.com) project in an **EU region** (the Privacy Policy says so).
2. Run `supabase/migrations/20261225212635_accounts.sql` in the project (SQL Editor, or the Supabase connector).
3. Under **Authentication**: keep email confirmation on, set the minimum password length to 8, set **Site URL** to `https://7s8.github.io/avenir/account.html` and add the same address to **Redirect URLs**.
4. Connect an email service (custom SMTP). The built-in one sends only to the project's own team. Then paste `supabase/templates/confirm.html` and `reset.html` into the "Confirm signup" and "Reset password" templates.
5. Put the project address and the **publishable** key into `accounts` in `js/content.js`. Never put a secret key there: the file is public.
6. Have the Privacy Policy and Terms checked before inviting people.
7. Set `accounts.open` to `true` and raise the version numbers.

Who may read or change what is decided by the rules in that SQL file. New profiles are private, every account follows the official AVENIR profile, and nobody can remove that follow. To hide a profile, set its `status` to `hidden` in the `profiles` table.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `space.html` | SPACE: opportunities, filters, saved items, application tracker |
| `account.html`, `profile.html` | Sign-up, sign-in, own profile and settings; a profile as others see it |
| `about.html` | Story, mission, vision, values and team |
| `pulse.html`, `vision.html` | What is planned for the two products that are still being built |
| `chapters.html`, `partners.html` | Chapters and Clubs; partnerships |
| `contact.html` | Contact form: prepares an email that the visitor sends (`?topic=club` opens it on a topic) |
| `privacy.html`, `terms.html`, `guidelines.html` | Legal pages and Community Guidelines |
| `js/content.js` | All text, opportunities, projects and links |
| `js/main.js` | Fills every page, language switch, checklists, cities |
| `js/space.js` | Catalogue, filters, saved items and tracker (kept in the visitor's browser, and in the account of a person who is signed in) |
| `js/contact.js` | The contact form |
| `js/cloud.js`, `js/account.js`, `js/profile.js` | Connection to the accounts database, account page, profile page |
| `js/supabase.js` | Supabase's own library, unchanged (MIT license) |
| `supabase/` | Database tables and access rules, email letters |
| `js/globe.js`, `js/earth.js` | The night Earth and its light map |
| `js/symbols.js` | Small "avenir" letters that light up under the cursor or a finger, in sections marked `data-symbols`, and the big AVENIR sign in the footer |
| `js/scenes.js` | Moving dotted pictures on the product steps |
| `js/art.js`, `js/land.js`, `js/logo.js` | Dotted pictures, map shape, logo and icons |
| `assets/` | Logo files and favicon |

## Credits

City lights: NASA Earth Observatory. Land shapes: Natural Earth. Social icons: Simple Icons. Font: Inter (SIL Open Font License), stored in `assets/fonts`.
