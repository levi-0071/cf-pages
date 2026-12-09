# Codeforces pages for PhoneBox

Three small landscape web pages, plus an opening page (`index.html`) that links them, that show your Codeforces stats. They are made to be shown on a phone through a [PhoneBox](#use-in-phonebox) widget, but they also work in any browser.

| Page | What it shows |
| --- | --- |
| `cf-heatmap.html` | Heatmap of problems solved per day, three months side by side. Arrows move back and forth by month. |
| `cf-rating.html` | Rating graph over all your rated contests, with Codeforces colour bands. Tap a point to see the contest, rank and rating change. |
| `cf-latest.html` | The most recent problem you solved: rating, name, time, language, tags and a link to open it. |
| `cf-potd.html` | A problem of the day picked for your rating: warm-up, grow or stretch levels, a streak counter, and tags hidden until you ask. |

The pages read your public data from the Codeforces API. They need no server, no login and no build step. They refresh every 10 minutes and keep a local copy, so they still show something if the network drops.

## How a problem is counted

A problem counts once, on the day of your first accepted submission. Later accepted submissions to the same problem are ignored by the heatmap.

## Set your handle

Pick one of these:

1. **In the link (easiest):** add `?handle=yourhandle` to the page address.
   `https://levi-0071.github.io/cf-pages/cf-heatmap.html?handle=yourhandle`
2. **In the file:** edit the `HANDLE` line near the top of the script in each file.
   ```js
   const HANDLE = "yourhandle";
   ```
3. **On first load:** leave it empty and type the handle when the page asks. It is remembered in the browser. Tap the small handle text in the bottom-right corner to change it.

## Host on GitHub Pages

1. Put the three `.html` files in a **public** repository (this one is `levi-0071/cf-pages`).
2. Go to **Settings → Pages**.
3. Set Source to **Deploy from a branch**, choose branch `main` and folder `/ (root)`, then save.
4. After a minute or two, the pages are available at:
   - `https://levi-0071.github.io/cf-pages/cf-heatmap.html`
   - `https://levi-0071.github.io/cf-pages/cf-rating.html`
   - `https://levi-0071.github.io/cf-pages/cf-latest.html`

Open the live pages: [heatmap](https://levi-0071.github.io/cf-pages/cf-heatmap.html) · [rating](https://levi-0071.github.io/cf-pages/cf-rating.html) · [latest solved](https://levi-0071.github.io/cf-pages/cf-latest.html)

After you change a file, the live page can take about a minute to update.

## Use in PhoneBox

1. Add a custom widget to a page.
2. Choose **Web page address**.
3. Paste one of the links above, including `?handle=yourhandle`.
4. Repeat for each page you want, using a full-size widget (12 columns by 6 rows) for a landscape layout.

If a page stays blank inside PhoneBox but works in your phone's browser, the widget sandbox is probably blocking requests to Codeforces.

## Themes

The look of every page comes from three shared files that sit next to the pages:

| File | Role |
| --- | --- |
| `themes.json` | The themes: Default, Sakura, Spider-Man and Batman. Each one lists colours, the heatmap shades, font, corner radius and a background. |
| `theme.css` | Shared styles for the pages, written with CSS variables so a theme can change them. |
| `theme.js` | Loads `themes.json` and applies the chosen theme. |

Choose a theme in one of two ways:

1. Use the theme picker on `index.html`. The choice is remembered and added to the links on that page.
2. Add `&theme=` to any page address, for example `cf-heatmap.html?handle=yourhandle&theme=batman`. Use `sakura`, `spiderman`, `batman` or `default`. This is the safer option inside PhoneBox, where the browser may not remember choices.

To add your own theme, copy one block in `themes.json`, give it a new key and change the values. It then appears in the picker automatically.

### Tailwind

`theme.js` also maps the theme to Tailwind when Tailwind is on the page, so classes such as `bg-bg`, `text-ink`, `border-line`, `bg-acc` and `bg-heat-3` follow the current theme. The existing pages use their own CSS, not Tailwind classes.

## Notes

- Everything shown is public Codeforces data, so a public repo exposes nothing private.
- Dates and times use the device's local time zone.
- Problems from gym contests link to the gym page; all others link to the regular contest page.

## Themes

Pick a theme by adding `?theme=` to any page address, or from the theme menu on the home page. The choice is remembered in the browser.

| Theme | Look |
| --- | --- |
| `default` | Dark navy with green heat colours |
| `sakura` | Light pink with a petal pattern |
| `spiderman` | Navy-black with red and blue glows, Cabin font, skewed red buttons, a blue-to-red heatmap and a rotating photo background from the `img/` folder |
| `batman` | Near-black with yellow heat colours |
| `ironman` | Dark red with gold heat colours and an arc-reactor glow |

Example: `https://levi-0071.github.io/cf-pages/cf-heatmap.html?handle=yourhandle&theme=batman`

All colours, fonts and corner radius live in `themes.json`. To add a theme, copy one entry, give it a new key and change the values. Shared styling is in `theme.css`. The home page also loads Tailwind, so classes such as `bg-card`, `text-ink` and `border-line` follow the active theme.
