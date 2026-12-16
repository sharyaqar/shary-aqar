# Cloudflare manual upload — SHARY AQAR

Account: sharyaqar@gmail.com. Repo: sharyaqar/shary-aqar. Live GitHub Pages: https://sharyaqar.github.io/shary-aqar/

## Why manual
Cloudflare sign-up in the automated browser loops on "Verify you are human", and Continue with Google on the login page returns "Unable to sign in" because no Cloudflare account is linked to the sharyaqar@gmail.com Google identity yet. Login cannot create an account; sign-up must be completed once in a normal browser.

## Option A (recommended): connect GitHub, auto-deploy
1. Open https://dash.cloudflare.com/sign-up in your normal browser/phone.
2. Pass the human check, choose Continue with Google, pick sharyaqar@gmail.com. (Or sign up with email sharyaqar@gmail.com and a new Cloudflare password, then verify the email.)
3. In the dashboard go to Workers & Pages > Create > Pages > Connect to Git.
4. Authorize GitHub as sharyaqar, select repository sharyaqar/shary-aqar.
5. Project name: sharyaqar (if taken by the old account project, use shary-aqar and add a custom domain later; do not delete the old project until ownership is confirmed).
6. Production branch: main. Framework preset: None. Build command: leave empty. Build output directory: / (root). Root directory: leave empty.
7. Save and Deploy. Every push to main will then publish automatically.
8. Open the *.pages.dev URL and check homepage, admin.html, about.html, terms.html, logo and Share.

## Option B: direct upload (no Git connection)
1. Download the repo ZIP: https://github.com/sharyaqar/shary-aqar/archive/refs/heads/main.zip
2. Unzip it. The site files are at the top level: index.html, admin.html, about.html, terms.html, site-fixes.js, logo.svg, og-image.svg, manifest.webmanifest, sw.js, icons.
3. Cloudflare dashboard > Workers & Pages > Create > Pages > Upload assets.
4. Project name: sharyaqar. Drag the unzipped files (not the outer folder) into the upload box, then Deploy.
5. Repeat this upload after every site change, or switch to Option A for auto-deploy.

## After deploy
- Firebase Authentication authorized domains already include sharyaqar.github.io and sharyaqar.pages.dev. If the Pages URL is different, add that exact domain in Firebase console > Authentication > Settings > Authorized domains, or Google sign-in will fail on that domain.
- Admin is https://sharyaqar.github.io/shary-aqar/admin.html (also /admin.html on Pages). Only sharyaqar@gmail.com can use it.
- Firebase Storage needs the Blaze plan; until then use Firestore-embedded compressed images or Google Drive links in admin upload.
- Do not delete the old site, old repos, old Firebase project, or the existing sharyaqar.pages.dev project until the new account ownership is confirmed.

## Wrangler alternative (computer with Node.js)
```bash
npm install -g wrangler
wrangler login
wrangler pages deploy . --project-name sharyaqar
```
Run it from inside the unzipped repo folder, signed in as sharyaqar@gmail.com.
