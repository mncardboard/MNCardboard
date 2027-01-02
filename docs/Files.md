# Files

What everything in this repo is for. **Most** files (practically all files under a directory) **say what they're for** at the top; this document doesn't give details the file does itself.

Files that aren't part of the site go under `exclude:` in `_config.yml`, or they will be published.

### Pages

| File | Page |
| :-- | :-- |
| `index.md` | The home page: what mncb is, how it works, who it's for, the card games, where it's at, the latest news |
| `features.md` | `/features/` (*What it does*): setups, selling, and every card and mncb word explained |
| `try.html` | `/try/`: the downloads, from `_data/` |
| `working-build.html` | `/working-build/`: the newest code that builds and passes its tests (not a release), from `_data/working_build.json` |
| `help/` | `/help/`: how to use the app, questions, fixing problems, testing and usage stats |
| `roadmap.md` | `/roadmap/`: what's next for the app |
| `money.md` | `/money/`: how mncb makes money |
| `credits.md` | `/credits/`: everyone whose cards, prices, pictures and code the app and the site use, and sponsors |
| `news.html` | `/news/`: how to follow the feeds, then every post in full under All, App and Website tabs |
| `archive.html` | `/news/archive/`: archived posts |
| `authors.html` | `/authors/`: everyone who writes for the site |
| `404.md` | The "page not found" page |
| `feed.xml`, `feed/` | The feeds for feed readers: `/feed.xml` (everything), `/feed/app.xml` and `/feed/website.xml` |
| `sitemap.xml`, `robots.txt` | For search engines |

### Posts and authors

| Folder | What's in it |
| :-- | :-- |
| `_posts/` | Updates, one file each, named `YYYY-MM-DD-title.md` ([Posts](Posts.md)) |
| `_authors/` | One file per author; each gets a page at `/authors/<file name>/` ([Authors](Authors.md)) |
| `admin/` | The post editor at `/admin/` (Decap CMS); settings in `admin/config.yml` ([Editor](Editor.md)) |

### What pages are made of

| Folder or file | What's in it |
| :-- | :-- |
| `_config.yml` | Site settings: title, header menu, socials, defaults, and what isn't part of the site |
| `_layouts/` | The frame around each kind of page. `default.html` is around every page |
| `_includes/` | Pieces of HTML used by the pages and layouts |
| `_sass/` | One stylesheet per part of the site, put together by `assets/main.scss` ([Styles](Styles.md)) |
| `assets/js/` | The scripts. The site works without them |
| `assets/images/` | The icons, and authors' pictures |

### Data

`_data/` has the lists and numbers that pages show. Most of it gets edited by hand, like the card games, setups, glossary and sponsors. These don't:

| File | Written by |
| :-- | :-- |
| `test_build.json` | The app's app-updates workflow |
| `working_build.json` | The app's working-build workflow |
| `release.json` | `.github/scripts/release_json.py`, once there's a release |

### GitHub

| Folder | What's in it |
| :-- | :-- |
| `.github/workflows/` | Deploying the site, sharing new posts on our socials, and posting new builds in the Discord |
| `.github/scripts/` | What those workflows run, and `release_json.py` |
| `.github/ISSUE_TEMPLATE/` | The forms for new issues |

### Not part of the site

| Folder or file | What it's for |
| :-- | :-- |
| `docs/` | These docs, and `pages-cms-links.user.js`, which makes their links work in Pages CMS |
| `stats/` | The Cloudflare Worker (and its D1 database) that keeps the site's and the app's usage stats ([Usage stats](../stats/README.md)) |
| `cms-auth/` | The Cloudflare Worker that handles "Sign in with GitHub" for the editor |
| `package.json`, `tsconfig.json` | Type-checking, and running the editor locally ([Running the site](Running.md)) |
| `Gemfile` | The gems the site needs. Jekyll, plus TZInfo for the time zone |

There's no theme and no plugins. Everything the site used minima, jekyll-feed and jekyll-seo-tag for is its own now (`_layouts/default.html`, `_sass/_base.scss`, `_includes/seo.html`, the feeds).
