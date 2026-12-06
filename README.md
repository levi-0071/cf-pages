# Codeforces pages for PhoneBox

Three small landscape web pages that show your Codeforces stats. They are made to be shown on a phone through a [PhoneBox](#use-in-phonebox) widget, but they also work in any browser.

| Page | What it shows |
| --- | --- |
| `cf-heatmap.html` | Heatmap of problems solved per day, three months side by side. Arrows move back and forth by month. |
| `cf-rating.html` | Rating graph over all your rated contests, with Codeforces colour bands. Tap a point to see the contest, rank and rating change. |
| `cf-latest.html` | The most recent problem you solved: rating, name, time, language, tags and a link to open it. |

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

## Notes

- Everything shown is public Codeforces data, so a public repo exposes nothing private.
- Dates and times use the device's local time zone.
- Problems from gym contests link to the gym page; all others link to the regular contest page.
