# TurboX RC Racing Car — Demand Test Landing Page

A static, framework-free landing page built to **test buying demand** for the
TurboX RC Racing Car before manufacturing/launch. "Buy Now" clicks are tracked
as a Google Analytics conversion event and redirected to a Google Form instead
of a real checkout.

No React, Vue, Bootstrap, jQuery, PHP, or Node.js — just HTML, CSS, and vanilla
JavaScript, ready to drop straight into GitHub Pages.

```
rc-car/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── hero.jpg
    ├── gallery1.jpg
    ├── gallery2.jpg
    ├── gallery3.jpg
    └── favicon.png
```

> **Note on images:** the files in `images/` are placeholder graphics (labeled
> "REPLACE..."), generated so the page has something to render. Swap them for
> real product photos before you start driving traffic — same filenames, and
> ideally similar dimensions (hero ~1600×1200, gallery ~900×900 square,
> favicon 512×512).

---

## 1. Upload to GitHub

1. Create a new repository on GitHub (e.g. `rc-car-landing`).
2. Upload all files in this folder, **keeping the folder structure intact**
   (the `images/` folder must stay next to `index.html`).
   - Easiest way: on the repo page, click **Add file → Upload files**, drag in
     everything, and commit.
   - Or via git:
     ```bash
     git init
     git add .
     git commit -m "Initial TurboX landing page"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/rc-car-landing.git
     git push -u origin main
     ```

## 2. Enable GitHub Pages

1. In your repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
4. GitHub will publish your site at:
   `https://YOUR-USERNAME.github.io/rc-car-landing/`
   (first deploy can take 1–2 minutes).

## 3. Paste your Google Analytics (GA4) ID

Open `index.html` and find **two** places containing `G-XXXXXXXXXX`
(inside the `<head>`, near the top):

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  ...
  gtag('config', 'G-XXXXXXXXXX'); // TODO: replace with your GA4 Measurement ID
</script>
```

Replace **both** occurrences of `G-XXXXXXXXXX` with your real GA4 Measurement
ID (found in **GA4 Admin → Data Streams → your web stream**, format
`G-XXXXXXXXXX`).

## 4. Paste your Microsoft Clarity code

Still in `index.html`, find this block in the `<head>`:

```html
<script type="text/javascript">
  (function(c,l,a,r,i,t,y){
    ...
  })(window, document, "clarity", "script", "YOUR_CLARITY_PROJECT_ID"); // TODO
</script>
```

Replace `YOUR_CLARITY_PROJECT_ID` with your real Clarity project ID (found at
[clarity.microsoft.com](https://clarity.microsoft.com) → your project →
**Settings → Setup**).

## 5. Replace the Google Form link

Open `script.js` and find this line near the top:

```js
var GOOGLE_FORM_URL = "https://forms.gle/YOUR_FORM_LINK";
```

Replace it with your real Google Form short link (Google Forms → **Send** →
link icon → copy the `forms.gle/...` URL). Every "Buy Now" button on the page
uses this single variable, so you only need to change it once.

## 6. Publish

Commit and push your changes (or re-upload the edited files through the
GitHub web UI). GitHub Pages auto-rebuilds on every push to `main` — refresh
your Pages URL after a minute to see the live update.

## 7. Test Buy Now tracking

1. Open your live GitHub Pages URL.
2. Open your browser's DevTools → **Network** tab, filter for `collect` or
   `google-analytics`.
3. Click any **Buy Now** button on the page.
4. You should see:
   - A network request fire to Google Analytics (confirms `gtag` sent the
     event) just before the page redirects to your Google Form.
   - The browser navigate to your `forms.gle` link.
5. In **GA4 → Reports → Realtime**, look for an event named
   `buy_now_clicked` with category `Button` and label `TurboX RC Car`
   (this can take a minute to appear).
6. Optional: in GA4, mark `buy_now_clicked` as a **key event/conversion**
   under **Admin → Events**, so it rolls up into your conversion reporting.

---

## What this page is (and isn't)

- **Is:** a demand-testing tool. Every "Buy Now" click is a signal of
  purchase intent, captured as a conversion event and routed to a form where
  you can collect contact details or pre-orders.
- **Isn't:** a real checkout. There's no payment processing, cart, or order
  system — by design, so you can validate interest before investing in
  inventory or a full storefront.

## Customizing content

- Product copy, pricing, and specs live directly in `index.html` — search for
  `₹1,499` / `₹2,999` to find every price mention if you need to update them.
- Colors and type live in `style.css` under the `:root` block at the top
  (CSS custom properties like `--color-orange`, `--font-display`, etc.).
- FAQ questions are in the `<section class="faq">` block — each Q&A is one
  `.accordion__item`; copy/paste the block to add more.
