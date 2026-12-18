# Betty landing

Static marketing site of Betty, served at https://betty.artysan.dev. Plain HTML and CSS, no build
step:

- `index.html`: the landing page and its contact form
- `conditions.html`: terms of use
- `confidentialite.html`: privacy policy
- `brand/`: icon and logotypes (SVG)
- `stores.js`: the App Store and Google Play URLs, shared by `index.html` (store buttons of the
  hero and the footer) and `app/index.html`. On a phone each page only shows that phone's store,
  and an Android tap opens the Play Store app directly (intent, falling back to the web page).
- `app/index.html`: where every mail button of the API points (`/app`, `/app/campaigns`...). With
  the app installed, the phone opens it instead (universal links / App Links). Without it, the page
  sends a phone to its store and shows both stores on a computer.
  `404.html` sends any other `/app/...` path there.
- `.well-known/`: `apple-app-site-association` and `assetlinks.json`, which let the app open
  `/app/*` links (Apple Team ID, Play app signing certificate). `.nojekyll` keeps GitHub Pages from
  dropping this dot-folder.

## Preview locally

Open `index.html` in a browser, or serve the folder with any static server:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Publishing

GitHub Pages publishes the default branch as is, on the domain set in `CNAME`
(`betty.artysan.dev`): whatever is pushed there is live.

## Contact form

`CONTACT_ENDPOINT` is still empty in `index.html` (`// TODO`), so the form opens the visitor's mail
app with a `mailto:` to contact@artysan.dev. Set it to a form service URL (Formspree, Web3Forms, an
API route...) that accepts a POST of form data to send submissions there instead.
