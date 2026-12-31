# MNCardboard

*[Badges](#badges) are on the bottom of this page.*

The source for [mncardboard.com](https://mncardboard.com), the website for
Minnesota Cardboard (**MNCB**) which is an inventory app for trading card collections
(Magic: The Gathering, Pokémon and more), in development for Windows, macOS and
Linux.

- The site will provide nearly identical functionality to the app for most casual
  users, while power users *may need* the app to unlock MNCB's full
  potential.

Every issue (the app's and the site's) and what's being worked on can be found
on [our project board](https://github.com/orgs/mncardboard/projects/1).

---

### Table of Contents

- [MNCardboard](#mncardboard)
    - [Table of Contents](#table-of-contents)
    - [Docs](#docs)
  - [What the Site Is Currently Capable Of](#what-the-site-is-currently-capable-of)
  - [What the Site Is Planned to Do](#what-the-site-is-planned-to-do)
  - [Badges](#badges)

### Docs

| Doc | What it's for |
| :-- | :-- |
| [Running the site](docs/Running.md) | Running it on your own computer, and type-checking the scripts. |
| [Files](docs/Files.md) | What every file and folder is for. |
| [Posts](docs/Posts.md) | Writing, updating and archiving posts. |
| [Authors](docs/Authors.md) | Becoming an author, and adding one. |
| [Editor](docs/Editor.md) | How `/admin/` works, using it locally, and setting up its sign-in. |
| [Styles](docs/Styles.md) | Rules for the stylesheets. |
| [Usage stats](stats/README.md) | What's counted, and how to look at it. |
| [Contributing](CONTRIBUTING.md) | How to help, and what happens to an issue. |
| [Security](SECURITY.md) | Reporting a security problem. |
| [Support](SUPPORT.md) | Where to get help with the app or site. |
| [Code of conduct](CODE_OF_CONDUCT.md) | How everyone here treats each other. |

## What the Site Is Currently Capable Of

The site posts updates on the app's and the website's development. Follow the
updates with any feed reader at
[mncardboard.com/feed.xml](https://mncardboard.com/feed.xml) (everything),
[/feed/app.xml](https://mncardboard.com/feed/app.xml) or
[/feed/website.xml](https://mncardboard.com/feed/website.xml), or read them at
[mncardboard.com/news/](https://mncardboard.com/news/).

- **News:** every post on the news page, under All, App and Website tabs,
  with the newest three shown at the bottom of the home page. Dates/times are
  shown in the reader's own time zone (or UTC if they have scripts turned off).
- **Authors:** each post links to its authors, and every author has a page listing
  their posts and info about them
  ([mncardboard.com/authors/](https://mncardboard.com/authors/)).
- **Archive:** older posts can be archived. They leave the feed and news pages
  but keep their own pages, listed at
  [mncardboard.com/news/archive/](https://mncardboard.com/news/archive/).
- **Light/Dark mode:** follows the reader's system settings by default, able to
  be manually changed via a button in the title bar.
- **Editor:** developers can write, edit, archive, and delete posts and manage
  authors at `/admin/`, signing in with GitHub.

GitHub Pages will build the site with Jekyll on every push to `main`, including
every save from the editor.

## What the Site Is Planned to Do

**Note:** Your entire inventory (all cards MNCB is aware you personally own) is
also referred to as a **collection**. However, you can still create custom
collections, which may consist of cards within *your collection* (inventory) or
from any of the supported card games' entire card collections (cards you don't own).

**Most of what the app does, just hosted and running in a browser:**

- **Add cards** from a photo, by picking them from the list of every card, or
  by importing the pictures or collection you already have.
- **Sort cards** automatically, the way you set it up, with optional SKUs for
  sellers.
- **Track your inventory:** what you have and what has already sold.
- **See prices** from several markets, for cards, decks or whole collections.
- **Search** cards however you need, by almost anything about them (*want to
  find cards with skeletons in the art? Or Magic: The Gathering creatures with
  flying that are black and red, with mana value 2 to 5, costing between $4 and
  $10 on average (*most prints*: [Rakdos, Lord of Riots])?*).
- **Build decks** from your collection, or from any card from any of our
  supported card games.
- **Fill out binders:** pick a set and see it laid out like a real binder, with
  the cards you have in their spots and the ones you're missing left empty. See
  how close you are to completing it (or the *master set*, with every version of
  each card), what the rest would cost, and how you could pull them yourself.
- **Build custom collections:** share them, collect all the cards for the
  collection, compare different collection prices to get the best deal, and
  more.
- **Share** cards, decks, sets/binders, or whole collections with a link.
- **Sell** cards on the sites that let apps like MNCB list for you (the home
  page says what each one allows right now). View and manage all of your
  ongoing and past sales in one place!

## Badges

*Public (MIT)* **[`QCDX`](https://github.com/cooldood155/QCDX) Repository Badges (tool used to build MinnesotaCardboard):**

[![ci](https://github.com/cooldood155/QCDX/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/cooldood155/QCDX/actions/workflows/ci.yml)
[![release](https://github.com/cooldood155/QCDX/actions/workflows/release.yml/badge.svg)](https://github.com/cooldood155/QCDX/actions/workflows/release.yml)
[![template-sync](https://github.com/cooldood155/QCDX/actions/workflows/template-sync.yml/badge.svg?branch=main)](https://github.com/cooldood155/QCDX/actions/workflows/template-sync.yml)

*Private* **[`MinnesotaCardboard`](https://github.com/cooldood155/MinnesotaCardboard) Repository Badges:**

[![catalog](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/catalog.yml/badge.svg)](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/catalog.yml)
[![update-site](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/update-site.yml/badge.svg?branch=main)](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/update-site.yml)
[![app-updates](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/app-updates.yml/badge.svg?branch=main)](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/app-updates.yml)
[![verify](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/verify.yml)
[![phones](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/phones.yml/badge.svg)](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/phones.yml)
[![working-build](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/working-build.yml/badge.svg)](https://github.com/cooldood155/MinnesotaCardboard/actions/workflows/working-build.yml)

**MNCardboard (current) Repository Badges:**

[![Deploy site](https://github.com/mncardboard/MNCardboard/actions/workflows/jekyll-gh-pages.yml/badge.svg?branch=main)](https://github.com/mncardboard/MNCardboard/actions/workflows/jekyll-gh-pages.yml)

[Rakdos, Lord of Riots]: https://scryfall.com/card/cmr/532/rakdos-lord-of-riots
