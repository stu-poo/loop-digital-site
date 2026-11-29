# Loop Digital website

Source for [loopdigital.co.nz](https://loopdigital.co.nz). Plain static HTML/CSS/JS, served by the
`loop-site-web-1` nginx container on the Hostinger VPS from `/docker/loop-site/site`.

| Path | Page |
|---|---|
| `index.html` | Home |
| `work.html` | Our work (cards load images from `img/work/<name>.jpg`) |
| `start/index.html` | Website Starter questionnaire (posts to Web3Forms) |
| `thanks.html` | Form thank-you page |
| `styles.css`, `site.js` | Shared styles and scripts |

Not in this repo: `preview/` (client demo pages with client photos) stays on the server only.

## Making a change
1. Branch, edit, open a PR. Check the page locally by opening the HTML file in a browser.
2. Merge to `main` when it looks right.
3. On the VPS (hPanel → VPS → Web console): `bash /root/loop-digital-site/deploy/deploy.sh`
   - First time only, clone it: `git clone https://github.com/stu-poo/loop-digital-site /root/loop-digital-site`
   - The script backs up the live site to `/root/loop-site-backups/<timestamp>` before copying, and fixes
     folder permissions so nginx can read everything.

## Cache busting
Pages load `styles.css?v=YYYYMMDD` and `site.js?v=YYYYMMDD`. When you change either file, bump the date in
`index.html`, `work.html` and `thanks.html` so returning visitors get the new version.

## Work page images
16:10 JPGs, 1200×750, named to match each card's `data-img`, with 1600×1000 versions in `img/work/large/`
for the click-to-enlarge viewer.
