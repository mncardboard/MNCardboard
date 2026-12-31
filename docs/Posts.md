# Posts

News posts are written in [the editor](Editor.md), or added as a file in `_posts/` with the naming format `YYYY-MM-DD-title.md`. Either way, the site publishes them once it reaches the repositories `main` branch.

A new post gets shared ocross our socials (that allow this) automatically, usually within minutes. Setting `social: false` (**Share on socials** in the editor) will **not share** the post to socials.

**Posts made from the app's repo** are in `_posts/mncb-app/` and `_posts/mncb/`. Anything changed in those two folders here will be reset/lost when the app repo updates/adds a post again. **Don't edit the app posts here**.

### Front matter

```yaml
---
title: The app has a name
date: 2026-11-02 18:30 -0600
topic: app
authors:
  - First Last
  - Another Author
---
```

| Field | In the editor | What it does |
| :-- | :-- | :-- |
| `title` | Title | The post's title |
| `date` | Date | When it went out. See [Dates](#dates) |
| `date_only: true` | Show only the date | Hides the time |
| `topic` | Topic | `app` or `website`. Each has its own tab on the news page and its own feed. Without it, a post is an app post |
| `authors` | Authors | Everyone who wrote it. The names have to match their [author](Authors.md) files |
| `last_modified_at` | Updated | Shows an "Updated" date, if it's more than an hour after `date` |
| `archived: true` | Archived | See [Archiving](#archiving) |
| `social: false` | Share on socials | Doesn't share it on our socials |
| `social_text` | Social text | What the social posts say. Without it, they use the title and description. The link is added either way |

### Dates

The time is written in your time zone (or whatever time zone you want) with its UTC offset, like the `-0600` above. Without the offset, it's read as UTC. For *Minnesota time*, that's `-0600` in winter (CST) and `-0500` in summer (CDT).

Pages show the date and time in the reader's own time zone, or in UTC (labeled "UTC") if they have scripts off. A `date` with no time only shows the date.

### Changing a post

The text can be changed any time. **The file name and `date` can't,** once it has been posted. The feeds use them to tell posts apart, and some readers would see it as a new post.

### Archiving

An archived post leaves the news page, the home page and the feeds, but keeps its own page (with a note that it's archived). Old links still work. Archived posts are listed on `/news/archive/`, and still show on their author's page.

Bringing one back means turning **Archived** off in the editor, or removing the `archived: true` line.
