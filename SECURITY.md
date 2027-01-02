# Security

Found a way to hurt someone's collection, their computer or their accounts
through mncb? Tell me **privately** and **as soon as possible**, not in a
public issue.

## Reporting one

Email [evanreumann@mncardboard.com](mailto:evanreumann@mncardboard.com) with
**Security** at the start of the subject:

- what it is and what someone could do with it
- how to make it happen (steps, a file, a picture, a link)
- the version (*Help > About*), the system, and test build or not

You'll get an answer within **3 days** saying I read it and how I plan to
fix the issue. I maintain mncb myself. A fix can take longer than that,
but you'll hear from me how it's going at least once a week until it's
fixed. Please don't tell anyone else about it until there's a fix out (or 90
days have gone by, whichever comes first). You'll be named in the fix's
changelog line only if you want to be.

## What's covered

| Part | Where |
| :-- | :-- |
| the desktop app | Windows, macOS, Linux: releases, test builds and the working build |
| the phone apps | Android (in the working build), and iPhone/iPad once they're out |
| the core | `database` and `api`: the collection files, imports, the zip and gzip unpacker, scanning |
| the card catalog | what `catalog.yml` builds and the app downloads |
| mncardboard.com | the site, its editor (`/admin/`) and its sign-in worker (`cms-auth/`) |
| usage stats | the worker and database that keep them (`stats/`), and what the app and site send to it |
| the workflows | anything that could get a secret (like `MNCB_SITE_PAT`) out of CI, or change what's published |

Good examples:

- a CSV, backup or catalog zip that writes outside mncb's folders, runs code or
  crashes the app
- a collection file that does something it shouldn't when it's opened
- a way to get into the site's editor without being one of its authors
- a test build that touches a real collection

## What isn't

These are known:

- A test build's 30 days go by the computer's clock (it's free, keeps its own
  collection, has no account or token behind it).
- Builds aren't signed yet: Windows warns, macOS asks for the quarantine flag
  to be taken off.
- Anyone can take the app apart. Nothing in it is secret (no keys, no
  tokens).

Problems on the sites mncb links to or gets cards and pictures from (Scryfall,
TCGplayer, TCGCSV, TCGdex, YGOPRODeck, eBay, Cardmarket, PriceCharting) aren't
covered either. Tell them about it by following their reporting procedure(s).

## Supported versions

**Before 1.0.0:** the newest minor version gets patches (all of `0.2.x`, for example). Once the next one is out, that one gets them instead.

**From 1.0.0 on:** every minor version (`1.0.x`, `1.1.x`, `1.2.x` and so on) gets patches until the next major version is out.

The working build always has the newest fixes. Anything older needs to be updated from [mncardboard.com](https://mncardboard.com/try/) first.

## What mncb does to stay safe

- **Your collection stays on your computer.** There's no account, and the app
  never uploads your collection.
- **The app's usage stats are off until you say yes.** They count how it gets
  used, never what's in your collection. The site counts visits without asking,
  but never who you are, and it can be turned off. Everything both of them send
  is listed on [Usage stats](https://mncardboard.com/help/usage-stats/).
- **Everything else is a download** (HTTPS): the card catalogs and card
  pictures. The sites they come from can see which ones get asked for.
- **Files are checked before they're trusted.** Every collection, extras and
  scan index file has its own `application_id`, and a newer one is refused. The
  zip unpacker skips any name with `..`, a drive or a leading slash, and checks
  every file's CRC-32.
- **Test builds can't touch a real collection.** They keep their own in a
  `test-build` folder.
- **Builds come from GitHub (CI).** Release and test builds are
  made by CI and provide a SHA-256 for every download.
- **The site's editor can't get to private repos.** Signing in asks for
  `public_repo` only, and only people who can push to the site's repo get in.
