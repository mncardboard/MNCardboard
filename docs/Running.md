# Running the Site

Running the site locally requries [Ruby](https://www.ruby-lang.org) with Bundler. Type-checking the scripts need [Node.js](https://nodejs.org).

```sh
bundle install
bundle exec jekyll serve --open-url
```

### Installing the gems

`bundle install` only needs to be run when:

- you haven't run it at least once for the site already
- a Ruby library (a "gem") is added/removed or has its version changed
- the `Gemfile.lock` needs to be regenerated
- you switch between branches with different gems
- you update your local version of Ruby

### Serving the site

`bundle exec jekyll serve` is used to build and serve the site locally on your system.

`exec` uses the project's current bundle (the project's gems in `Gemfile.lock` rather than your system's installed gems). `jekyll serve` builds the site, with the compiled output being placed into a `_site/` directory, starts a local web server (usually at `http://localhost:4000`), and watches for file changes, automatically rebuilding the site in the background (requiring you to refresh the page to see changes).

| Option | What it does |
| :-- | :-- |
| `s` | Short for `serve` |
| `--livereload`, `-l` | Injects a small script into the compiled site, automatically refreshing the page when the source is recompiled |
| `--open-url`, `-o` | If the site is correctly served, it is automatically opened for you (in your system's default web browser) |

Even though the site is automatically rebuilt, these need a server restart:

- Editing `_config.yml`
- Adding or removing a gem (`Gemfile`)

### Type-checking the scripts

The scripts are plain JavaScript with types in JSDoc comments (`@param`, `@type`). TypeScript checks them; nothing gets compiled, and the site serves the files as they are.

```sh
npm install # if needed
npm run typecheck
```

Nothing runs this for you, and the site still publishes with type errors in it. It gets run before pushing any change to `assets/js/`.

`tsconfig.json` only allows JavaScript up to ES2020; using something newer results in a type error, preventing scripts/pages that break in older browsers.
