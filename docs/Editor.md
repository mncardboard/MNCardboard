# Editor

[`/admin/`](https://mncardboard.com/admin/) lists the site's posts and authors and allows writing, editing and deleting them. Saving any changes updates the corresponding files and commits to `main`, and the site then rebuilds and republishes itself.

It's [Decap CMS](https://decapcms.org/docs/), with its settings in `admin/config.yml`. What each field does is in [Posts](Posts.md) and [Authors](Authors.md).

Saving within the editor rewrites the file's front matter block, removing any extra comments/attributes/etc. added outside the editor.

### Signing in

Anyone can sign in via GitHub, but **only** accounts that can push to this repo can see or change anything. Signing in gives the editor access to public repos (`public_repo`), never the private ones.

The sign-in lasts until you log out (top right of the editor). **Log out** on computers you don't own: the token can push to your repos.

### Using it locally

No sign-in required, and it only changes the files in your local copy of the site. Within one terminal, [serve the site](Running.md):

```sh
bundle exec jekyll serve --open-url
```

In another terminal, run the editor:

```sh
npm install # if needed
npm run editor
```

The editor is now at `http://localhost:4000/admin/` (your device may be serving the site under a different *port* than 4000, which Jekyll prints out). The URL must say `localhost`. `127.0.0.1` and `::1` will not work.

### Updating Decap

The editor is Decap's own public script. It isn't in this repo: `admin/index.html` loads it from unpkg, which hosts everything on npm. Anyone can read it, and that's fine *for now*, because the GitHub login is what controls who can change the site. The `integrity` hash there makes the browser refuse any file that isn't that exact version. To update it, get the new version's hash with the following commands, then change the version number and the hash in `admin/index.html`:

```sh
npm pack decap-cms@<version>
tar -xzf decap-cms-<version>.tgz package/dist/decap-cms.js
echo "sha384-$(openssl dgst -sha384 -binary package/dist/decap-cms.js | openssl base64 -A)"
```

### Setting up the sign-in

This is already done, and only needed again if the Worker or the GitHub OAuth App gets replaced.

GitHub sign-in uses a small server to swap its sign-in code for a token, keeping the secret off and away from the site. The Worker in `cms-auth/` is responsible for the swapping.

1. Deploy the Worker. In `cms-auth/`, run `npx wrangler login`, then `npx wrangler deploy`. Note the **Worker address** printed (e.g., `https://mncardboard-cms-auth.<you>.workers.dev`).
2. On GitHub, go to Settings > Developer settings > OAuth Apps > New OAuth App. Use `https://mncardboard.com` as the homepage and `<Worker address>/callback` as the callback URL.
3. Put the app's Client ID in `cms-auth/wrangler.jsonc`. Generate a client secret and run `npx wrangler secret put GITHUB_CLIENT_SECRET` (inputting the secret when asked). Run `npx wrangler deploy` again.
4. Put the Worker's address in `base_url` in `admin/config.yml`, then commit and push.
