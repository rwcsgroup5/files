# Pluk – Wat kook ik? / What can I cook?

A recipe matcher for Pluk CSA. Customers see recipes made from this week's harvest, tell it what is in their fridge and which basics they have (butter, oil, …), and get recipes they can cook now. Everything runs in the visitor's browser: no server, no AI costs.

## What's in here

| Path | What it is |
|---|---|
| `docs/index.html` | The whole tool in one file (recipes included). |
| `docs/harvest.json` | This week's harvest list, read by the page. |
| `scripts/update-harvest.mjs` | Reads the harvest from plukcsa.nl and rewrites `harvest.json`. |
| `.github/workflows/update-harvest.yml` | Runs that script automatically three times a week. |

## Option 1 – Its own web address (free, GitHub Pages)

1. In the repo: **Settings → Pages → Build and deployment**.
2. Source: **Deploy from a branch**. Branch: **main**, folder: **/docs**. Save.
3. After a minute the address appears at the top of that page, e.g. `https://<account>.github.io/<repo>/`.

The harvest list then refreshes by itself every Monday, Wednesday and Friday, and the site updates with it.

## Option 2 – Show it on plukcsa.nl

**a. Embed the web address from option 1.** Add a code block on a Cargo page and paste:

```html
<iframe src="https://<account>.github.io/<repo>/" title="Wat kook ik?"
  style="width:100%;height:1600px;border:0" loading="lazy"></iframe>
```

**b. Paste the whole tool into a Cargo page** (if Cargo allows scripts in page code). Then the tool reads the harvest straight from Pluk's own crop list, with no weekly job needed.

## Updating recipes

Recipes live in `site/index.html`, in the list called `R`. Each ingredient is `[key, amount for 2 people, unit, optional?, note]`. Crops that are on the harvest page but have no recipe yet show up as grey chips, as a reminder to add some.
