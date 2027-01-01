# Styles

Each part of the site has its *own* file in `_sass/`, and the top of each one lists what it styles. `assets/main.scss` puts them together. When two rules clash, the file listed later in it usually wins.

### Rules

- **Class names** start with the name of the file they're used in, then the part they style, like `.post-card-body` for the body of `_includes/post-card.html`. If a class is used in more than one file, it starts with the name of its `_sass/` file instead, like `.buttons-primary` for `_sass/_buttons.scss`. Then it's easy to tell where a rule goes.
- **Colors** come from `_sass/_colors.scss`, like `var(--text)`. Each one has a light and a dark version there, and the right one is used by itself.
- **A new file** gets added to `assets/main.scss`, before `screens`.
