# Minwa

The public Minwa site: customs and beliefs cultures share. It runs on Cloudflare Workers, with a D1 database and Google sign-in.

## 1. Put it live

1. In the Cloudflare dashboard, open Workers & Pages and create an application from a Git repository.
2. Pick this repository. Leave the build command empty and the deploy command as `npx wrangler deploy`.
3. Deploy. Cloudflare creates the database by itself. The site opens at `https://minwa.YOUR-NAME.workers.dev`.

People can browse straight away. Every later push to `main` goes live by itself.

## 2. Turn on Google sign-in

1. At console.cloud.google.com, create a project and fill in the OAuth consent screen (Google Auth Platform). Choose External, then publish the app so anyone can sign in.
2. Create a client: type Web application, with this redirect address:
   `https://minwa.YOUR-NAME.workers.dev/api/callback`
3. In Cloudflare, open the minwa Worker, then Settings > Variables and Secrets. Add the secret `GOOGLE_CLIENT_SECRET`. The client ID is already in `wrangler.jsonc`. Never put them in this repository.

With your own domain: add it to the Worker under Settings > Domains & Routes, and add `https://YOUR-DOMAIN/api/callback` to the Google client.

## The admin

`wrangler.jsonc` names the admin, waitheguy@gmail.com. The admin signs in with that Google account and gets a Review page.

## Change the content

Customs are in `builder/site/content/`. Run `npm install` and `npm run make` to rebuild `public/`, then commit it.

## Tests

`bash tests/run.sh` runs the real server and database on your computer with a stand-in for Google (needs Python with Playwright).
