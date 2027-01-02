# AVENIR

Website of AVENIR, a digital ecosystem for young people. English and Russian.

It is a plain static site: no build step, no dependencies to install. Open `index.html` in a browser to see it.

## Edit the site

All text and lists are in [`js/content.js`](js/content.js), in both languages. The notes at the top of that file explain how to add:

- the ecosystem cards (Space, Pulse, Vision) and the three steps of the first card (`framework`)
- opportunities on the page Discover (sorted by deadline; an item disappears the day after its deadline, so add new ones from time to time)
- projects
- cities on the globe (a city is shown only after `active: true` is added to it, when its chapter really works)
- the six cards about what a member can do (`gains`, page About); `status` says what already works
- social media links and the contact email (a network without an address is not shown on the site)
- the pages About, Pulse, Vision, Chapters, Partnerships and Contact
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

The database is the Supabase project **AVENIR** (Frankfurt). `accounts.open` in `js/content.js` is the switch: with `true` anyone can sign up, with `false` visitors see "Accounts open soon" and nothing is sent anywhere (the team can still try accounts at `account.html?try`; `account.html?try=off` leaves the test). Texts under `closed` in `js/content.js` take the place of the usual ones while the switch is `false`.

What accounts need:

1. A [Supabase](https://supabase.com) project in an **EU region** (the Privacy Policy says so). Done.
2. The tables and rules from `supabase/migrations/20261225212635_accounts.sql`. Done.
3. The project address and the **publishable** key in `accounts` in `js/content.js`. Never put a secret key there: the file is public. Done.
4. Under **Authentication → URL Configuration**: **Site URL** `https://7s8.github.io/avenir/account.html`, and the same address in **Redirect URLs**. Done.
5. Under **Authentication → Emails → SMTP Settings**: an email service, for example the mailbox of the project: host `smtp.gmail.com`, port `587`, the address as the username and an [app password](https://myaccount.google.com/apppasswords) as the password. The built-in one sends only to the project's own team, so without this step new people do not get the confirmation letter. Supabase's own letters work with the site; for letters in Russian and English in the look of AVENIR, paste `supabase/templates/confirm.html` and `reset.html` into the "Confirm signup" and "Reset password" templates.
6. The Privacy Policy and Terms, checked by an adult who is responsible for the project.

Who may read or change what is decided by the rules in that SQL file. New profiles are private, every account follows the official AVENIR profile, and nobody can remove that follow. To hide a profile, set its `status` to `hidden` in the `profiles` table.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `discover.html` | Opportunities: search, filters, details |
| `space.html` | Space: saved items and the application tracker |
| `account.html`, `profile.html` | Sign-up, sign-in, own profile and settings; a profile as others see it |
| `about.html` | Story, mission, vision, values and team |
| `pulse.html`, `vision.html` | What is planned for the two products that are still being built |
| `chapters.html`, `partners.html` | Clubs and Chapters with the application form; partnerships |
| `contact.html` | Contact form and the application for a Club or a Chapter: prepares an email that the visitor sends (`?topic=club` opens it on a topic) |
| `privacy.html`, `terms.html`, `guidelines.html` | Legal pages and Community Guidelines |
| `js/content.js` | All text, opportunities, projects and links |
| `js/main.js` | Fills every page, language switch, checklists, cities |
| `js/icons.js` | Line icons |
| `js/catalog.js` | Opportunity cards, details window, filters, saved items and tracker (kept in the visitor's browser, and in the account of a person who is signed in) |
| `js/contact.js` | The contact form |
| `js/cloud.js`, `js/account.js`, `js/profile.js` | Connection to the accounts database, account page, profile page |
| `js/supabase.js` | Supabase's own library, unchanged (MIT license) |
| `supabase/` | Database tables and access rules, email letters |
| `js/globe.js`, `js/earth.js` | The night Earth and its light map |
| `js/logo.js` | Logo and icons of the social networks |
| `assets/` | Logo files and favicon |

## Credits

City lights: NASA Earth Observatory. Land shapes: Natural Earth. Social icons: Simple Icons. Line icons: Lucide (ISC License). Font: Inter (SIL Open Font License), stored in `assets/fonts`.
