// ==UserScript==
// @name         Pages CMS links
// @namespace    https://mncardboard.com
// @version      1.0.5
// @description  Makes links work in the Pages CMS editor, and keeps links to repo docs inside of Pages CMS
// @match        https://app.pagescms.org/*
// @updateURL    https://raw.githubusercontent.com/mncardboard/MNCardboard/main/docs/pages-cms-links.user.js
// @downloadURL  https://raw.githubusercontent.com/mncardboard/MNCardboard/main/docs/pages-cms-links.user.js
// @grant        none
// @run-at       document-idle
// ==/UserScript==

// Click opens a link, Ctrl/Cmd+click or middle click opens it in a new tab,
// and Alt+click places the cursor in it for editing.
//
// The markdown isn't changed. Links resolve the same way they do on GitHub,
// then go to the file's Pages CMS page if its repo's .pages.yml lists it.

(() => {
  "use strict";

  const github = "https://github.com";
  const editor = ".ProseMirror";
  const repoLifetime = 5 * 60 * 1000;

  /** Pages of each repo and branch that's been linked to */
  const repos = new Map();

  const readRepo = async (owner, repo, branch) => {
    const query = new URLSearchParams({ owner, repo });
    if (branch) query.set("branch", branch);

    const response = await fetch(`/api/repository?${query}`);
    if (!response.ok) throw new Error(`${owner}/${repo}: ${response.status}`);
    return response.json();
  };

  const flatten = (items) =>
    items.flatMap((item) => item.type === "group" ? flatten(item.items ?? []) : [item]);

  const loadRepo = (owner, repo, branch) => {
    const key = [owner, repo, branch].join("/").toLowerCase();
    const saved = repos.get(key);
    if (!saved || Date.now() - saved.time > repoLifetime) {
      const request = (async () => {
        // The pages are only sent when a branch is asked for
        const name = branch || (await readRepo(owner, repo)).repository.defaultBranch;
        const data = await readRepo(owner, repo, name);
        return { branch: name, pages: flatten(data.configuration?.object?.content ?? []) };
      })();

      request.catch(() => repos.delete(key));
      repos.set(key, { request, time: Date.now() });
    }
    return repos.get(key).request;
  };

  const trim = (path) => path.replace(/^\/+|\/+$/g, "");
  const encode = (path) => path.split("/").map(encodeURIComponent).join("/");

  /** The Pages CMS page that's open right now */
  const openPage = () => {
    const match = location.pathname.match(
      /^\/github\/([^/]+)\/([^/]+)\/([^/]+)\/(file|collection)\/([^/]+)(?:\/(?:entry|edit)\/(.+))?$/);
    if (!match) return null;

    const [owner, repo, branch, type, name, path] =
      match.slice(1).map((part) => part && decodeURIComponent(part));
    return type === "collection" && !path ? null : { owner, repo, branch, type, name, path };
  };

  /** The repo, branch and file that's open right now */
  const openFile = async () => {
    const open = openPage();
    if (!open || open.type === "collection") return open;

    const { pages } = await loadRepo(open.owner, open.repo, open.branch);
    const page = pages.find((item) => item.name === open.name);
    return page ? { ...open, path: trim(page.path) } : null;
  };

  /** Where GitHub would send the link */
  const githubUrl = (href, file) => {
    if (/^[a-z][a-z\d+.-]*:|^\/\//i.test(href)) return new URL(href, github);

    const root = `${github}/${file.owner}/${file.repo}/blob/${encodeURIComponent(file.branch)}/`;
    return href.startsWith("/")
      ? new URL(href.slice(1), root)
      : new URL(href, root + encode(file.path));
  };

  /** The Pages CMS page for a GitHub URL, or null if there isn't one */
  const cmsUrl = async (url) => {
    if (url.origin !== github) return null;

    const [owner, repo, view, ref, ...rest] =
      trim(url.pathname).split("/").map(decodeURIComponent);
    if (!repo || ["orgs", "sponsors"].includes(owner)) return null;
    if (view && (!["blob", "tree"].includes(view) || !ref)) return null;

    const { branch, pages } = await loadRepo(owner, repo, ref === "HEAD" ? "" : ref ?? "");
    const path = rest.join("/") || "README.md";
    const base = `/github/${encode(`${owner}/${repo}`)}/${encodeURIComponent(branch)}`;

    const file = pages.find((item) => item.type === "file" && trim(item.path) === path);
    if (file) return `${base}/file/${encodeURIComponent(file.name)}${url.hash}`;

    const folder = pages.find((item) => item.type === "collection" && trim(item.path) === path);
    if (folder) return `${base}/collection/${encodeURIComponent(folder.name)}`;

    const collection = pages.find((item) => {
      if (item.type !== "collection" || !/\.mdx?$/i.test(path)) return false;
      const inside = trim(item.path) ? `${trim(item.path)}/` : "";
      if (!path.startsWith(inside)) return false;
      return item.subfolders !== false || !path.slice(inside.length).includes("/");
    });
    if (!collection) return null;
    return `${base}/collection/${encodeURIComponent(collection.name)}/entry/${encode(path)}${url.hash}`;
  };

  /** Same ids GitHub gives headings */
  const findHeading = (hash) => {
    let id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch { /* use it as is */ }

    const used = new Map();
    for (const heading of document.querySelectorAll(
      ["h1", "h2", "h3", "h4", "h5", "h6"].map((tag) => `${editor} ${tag}`).join())) {
      const slug = heading.textContent.trim().toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, "")
        .replace(/ /g, "-");
      const count = used.get(slug) ?? 0;
      used.set(slug, count + 1);
      if ((count ? `${slug}-${count}` : slug) === id.toLowerCase()) return heading;
    }
    return null;
  };

  const scrollToHeading = (hash) => {
    const heading = findHeading(hash);
    heading?.scrollIntoView({ block: "start" });
    return Boolean(heading);
  };

  /** Scrolls once the page's editor has loaded, oldEditor is the one being left */
  let headingTimer = 0;
  const waitForHeading = (hash, oldEditor) => {
    clearInterval(headingTimer);
    let tries = 0;
    headingTimer = setInterval(() => {
      const loaded = document.querySelector(editor) !== oldEditor;
      if ((loaded && scrollToHeading(hash)) || ++tries > 100) clearInterval(headingTimer);
    }, 100);
  };

  let reloadTimer = 0;
  const openInApp = (path) => {
    const url = new URL(path, location.origin);
    if (url.pathname === location.pathname) {
      if (url.hash) scrollToHeading(url.hash);
      return;
    }

    // Same as what the app's router does for its own links. It saves unsaved
    // edits as a draft before switching, and brings them back with the page
    const oldEditor = document.querySelector(editor);
    const key = Math.random().toString(36).slice(2, 10);
    const index = (history.state?.__TSR_index ?? 0) + 1;
    const state = { key, __TSR_key: key, __TSR_index: index };
    History.prototype.pushState.call(history, state, "", path);
    window.dispatchEvent(new PopStateEvent("popstate", { state }));

    if (url.hash) waitForHeading(url.hash, oldEditor);

    // If the app didn't switch pages, load it the slow way
    clearTimeout(reloadTimer);
    reloadTimer = setTimeout(() => {
      if (oldEditor?.isConnected && location.pathname === url.pathname) location.reload();
    }, 3000);
  };

  /** Where a link goes, and if that's in Pages CMS. Null if it goes nowhere */
  const resolve = async (href) => {
    const file = await openFile().catch(() => null);
    if (!file && !/^https?:/i.test(href)) return null;

    const url = githubUrl(href, file);
    if (!/^https?:$/.test(url.protocol)) return null;

    const page = await cmsUrl(url).catch(() => null);
    return { url: page ?? url.href, inApp: Boolean(page) };
  };

  let lastClick = 0;
  const follow = async (href, newTab) => {
    if (/^(mailto|tel):/i.test(href)) {
      window.open(href, "_blank");
      return;
    }
    if (href.startsWith("#") && !newTab) {
      scrollToHeading(href);
      return;
    }

    const click = ++lastClick;
    const target = await resolve(href).catch(() => null);
    if (!target || click !== lastClick) return;

    if (target.inApp && !newTab) {
      openInApp(target.url);
      return;
    }

    const tab = window.open(target.url, "_blank");
    if (tab) tab.opener = null;
    else location.assign(target.url);
  };

  /** Gets a link ready before it's clicked */
  const prepare = async (href) => {
    if (/^(#|mailto:|tel:)/i.test(href)) return;
    const target = await resolve(href);
    if (!target?.inApp) return;

    // The app loads a doc early when its sidebar link is hovered over
    const { pathname } = new URL(target.url, location.origin);
    if (pathname === location.pathname) return;
    for (const link of document.querySelectorAll("a[href]")) {
      if (link.closest(editor) || link.pathname !== pathname) continue;
      link.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      // Leaving right away would cancel it
      setTimeout(() => link.dispatchEvent(new MouseEvent("mouseout", { bubbles: true })), 200);
      break;
    }
  };

  /** GitHub's own badges: .../actions/workflows/ci.yml/badge.svg goes to .../ci.yml */
  const workflowHref = (src) =>
    src.match(/^(https:\/\/github\.com\/[^/]+\/[^/]+\/actions\/workflows\/[^/]+)\/badge\.svg/)?.[1] ?? null;

  /** The editor leaves image links out of the page, they're only in the saved markdown */
  const imageHref = async (src) => {
    const open = openPage();
    if (!open) return null;

    const { owner, repo, branch, type, name, path } = open;
    const query = new URLSearchParams({ owner, repo, branch, name });
    if (path) query.set("path", path);

    const response = await fetch(`/api/${type === "file" ? "files" : "entries"}?${query}`);
    if (!response.ok) return null;
    const { source } = await response.json();

    const images = (source ?? "").matchAll(
      /\[!\[[^\]]*\]\(\s*<?([^\s)>]+)[^)]*\)\]\(\s*<?([^\s)>]+)/g);
    for (const [, image, href] of images) {
      if (image === src) return href;
    }
    return null;
  };

  // The editor selects a link's text when it's clicked, so a selection doesn't
  // mean that text was highlighted. How far the mouse moved does.
  let pressed = { x: 0, y: 0 };
  document.addEventListener("mousedown", (event) => {
    pressed = { x: event.clientX, y: event.clientY };
  }, true);

  const onClick = (event) => {
    if (event.altKey || event.shiftKey || event.button > 1) return;
    if (Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > 5) return;

    if (!(event.target instanceof Element)) return;

    const newTab = event.ctrlKey || event.metaKey || event.button === 1;
    const link = event.target.closest(`${editor} a[href]`);
    const src = event.target.closest(`${editor} img`)?.getAttribute("src");
    const href = link ? link.getAttribute("href") : src && workflowHref(src);

    if (href) {
      event.preventDefault();
      event.stopImmediatePropagation();
      follow(href, newTab);
    } else if (src) {
      imageHref(src).then((found) => found && follow(found, newTab), () => {});
    }
  };

  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);

  let hovered = null;
  document.addEventListener("mouseover", (event) => {
    const link = event.target instanceof Element && event.target.closest(`${editor} a[href]`);
    if (link === hovered) return;
    hovered = link;
    if (link) prepare(link.getAttribute("href")).catch(() => {});
  }, true);

  const style = document.createElement("style");
  style.textContent = `
    ${editor} a[href],
    ${editor} img[src*="/badge.svg"] { cursor: pointer; }
    ${editor} :is(h1, h2, h3, h4, h5, h6) { scroll-margin-top: 5rem; } /* clears the top bar */
  `;
  document.head.append(style);

  openFile().catch(() => {});
  if (location.hash.length > 1) waitForHeading(location.hash, null);
})();
