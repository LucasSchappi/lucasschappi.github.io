/* Schappi Studios — admin mode. Loaded by site.js only when admin mode is on,
   so an ordinary visitor never downloads it.

   This is an authoring tool, not a permission. The site is static files on a
   CDN: there is no server to check a password against, so nothing here is
   hidden from anyone. It is deliberately built that way — everything it shows
   is already in the page the browser has, or is already public in the poll
   API, and nothing it does writes to a backend. Resetting the poll or a
   leaderboard stays where it is safe: the Apps Script editor, signed in as
   you. See docs/poll-setup.md.

   What it is for: seeing, on the real page, what is still unfinished. */
(function () {
  "use strict";

  var STORE_ON = "schappi-admin";
  var STORE_DAY = "schappi-admin-dayshift";

  function read(k) {
    try { return localStorage.getItem(k) || ""; } catch (e) { return ""; }
  }
  function write(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function drop(k) {
    try { localStorage.removeItem(k); } catch (e) {}
  }

  /* -- Style ------------------------------------------------------------
     Kept here rather than in site.css so that the stylesheet every visitor
     downloads carries no weight for a tool only you open. It is the one
     deliberate exception to "all theming lives in site.css". */
  var CSS = [
    ".sa { position: fixed; right: 12px; bottom: 12px; z-index: 9999;",
    "  width: 340px; max-width: calc(100vw - 24px); max-height: calc(100vh - 24px);",
    "  display: flex; flex-direction: column;",
    "  background: #fff; color: #1a1a1a; border: 1px solid #d9d9d9;",
    "  border-radius: 8px; box-shadow: 0 8px 28px rgba(0,0,0,.18);",
    "  font: 13px/1.45 -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }",
    ".sa[hidden] { display: none; }",
    ".sa__bar { display: flex; align-items: center; gap: 8px; padding: 8px 10px;",
    "  border-bottom: 1px solid #ececec; background: #fafafa; border-radius: 8px 8px 0 0; }",
    ".sa__title { font-weight: 600; margin: 0; font-size: 13px; flex: 1; }",
    ".sa__body { overflow: auto; padding: 4px 10px 10px; }",
    ".sa.is-shut .sa__body { display: none; }",
    ".sa.is-shut .sa__bar { border-bottom: 0; border-radius: 8px; }",
    ".sa h3 { font-size: 11px; text-transform: uppercase; letter-spacing: .06em;",
    "  color: #6b6b6b; margin: 14px 0 6px; }",
    ".sa p { margin: 6px 0; }",
    ".sa ul { list-style: none; margin: 0; padding: 0; }",
    ".sa li { margin: 0 0 4px; }",
    ".sa__btn { font: inherit; cursor: pointer; padding: 3px 8px; border-radius: 5px;",
    "  border: 1px solid #d0d0d0; background: #fff; color: #1a1a1a; }",
    ".sa__btn:hover { background: #f2f2f2; }",
    ".sa__btn--link { border: 0; background: none; padding: 2px 0; text-align: left;",
    "  color: #1257c4; text-decoration: underline; width: 100%; }",
    ".sa__row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }",
    ".sa__note { color: #6b6b6b; }",
    ".sa__ok { color: #1a6b33; }",
    ".sa__bad { color: #9a2020; }",
    ".sa__count { display: inline-block; min-width: 18px; padding: 0 5px; border-radius: 9px;",
    "  background: #efefef; text-align: center; font-variant-numeric: tabular-nums; }",
    ".sa code { font: 12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;",
    "  background: #f4f4f4; padding: 0 3px; border-radius: 3px; }",
    /* Markers drawn into the page itself. */
    ".sa-slot { display: inline-block; padding: 0 6px; border-radius: 4px;",
    "  background: #e7f0ff; color: #1a3f80; box-shadow: inset 0 0 0 1px #b8cdf0;",
    "  font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; }",
    ".sa-flash { outline: 3px solid #f0a500 !important; outline-offset: 3px;",
    "  scroll-margin: 90px; }",
    "@media (prefers-reduced-motion: no-preference) { .sa-flash { transition: outline-color .2s; } }"
  ].join("\n");

  /* -- Finding the unfinished bits -------------------------------------- */

  // <span class="todo">[...]</span> — copy nobody has written yet.
  function todos() {
    return Array.prototype.slice.call(document.querySelectorAll(".todo"));
  }

  // <!-- SLOT: ... --> — a region waiting for content. Comments are invisible
  // to querySelectorAll, so walk for them.
  function slots() {
    var found = [];
    if (!document.body || !document.createTreeWalker) return found;
    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT, null, false);
    var node;
    while ((node = walk.nextNode())) {
      var text = (node.nodeValue || "").trim();
      if (text.indexOf("SLOT:") === 0) {
        found.push({ node: node, label: text.slice(5).trim() });
      }
    }
    return found;
  }

  function flash(el) {
    if (!el || !el.scrollIntoView) return;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    el.classList.add("sa-flash");
    setTimeout(function () { el.classList.remove("sa-flash"); }, 1600);
  }

  /* -- The panel --------------------------------------------------------- */

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function section(parent, title) {
    parent.appendChild(el("h3", null, title));
    var box = el("div");
    parent.appendChild(box);
    return box;
  }

  function jump(box, label, get) {
    var b = el("button", "sa__btn sa__btn--link", label);
    b.type = "button";
    b.addEventListener("click", function () { flash(get()); });
    box.appendChild(el("li")).appendChild(b);
  }

  function build() {
    var style = el("style");
    style.id = "sa-style";
    style.textContent = CSS;
    document.head.appendChild(style);

    var panel = el("div", "sa");
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Admin mode");

    var bar = el("div", "sa__bar");
    bar.appendChild(el("p", "sa__title", "Admin mode"));

    var shut = el("button", "sa__btn", "–");
    shut.type = "button";
    shut.title = "Collapse";
    shut.setAttribute("aria-expanded", "true");
    shut.addEventListener("click", function () {
      var open = !panel.classList.toggle("is-shut");
      shut.textContent = open ? "–" : "+";
      shut.setAttribute("aria-expanded", String(open));
    });
    bar.appendChild(shut);

    var off = el("button", "sa__btn", "Turn off");
    off.type = "button";
    off.addEventListener("click", function () {
      drop(STORE_ON);
      drop(STORE_DAY);
      location.search = location.search
        .replace(/([?&])admin(=[^&]*)?/g, "$1")
        .replace(/[?&]$/, "");
    });
    bar.appendChild(off);
    panel.appendChild(bar);

    var body = el("div", "sa__body");
    panel.appendChild(body);

    unfinished(body);
    gameOfTheDay(body);
    backends(body);
    pageCheck(body);

    document.body.appendChild(panel);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.classList.contains("is-shut")) {
        panel.classList.add("is-shut");
        shut.textContent = "+";
        shut.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Unfinished copy and empty regions on this page. When the counts here are
     both zero, the page is done — the same test the README describes, only
     without reading the HTML to apply it. */
  function unfinished(parent) {
    var box = section(parent, "Unfinished on this page");
    var t = todos();
    var s = slots();

    var line = el("p", "sa__row");
    line.appendChild(el("span", "sa__count", String(t.length)));
    line.appendChild(el("span", null, t.length === 1 ? "unwritten line" : "unwritten lines"));
    line.appendChild(el("span", "sa__count", String(s.length)));
    line.appendChild(el("span", null, s.length === 1 ? "empty region" : "empty regions"));
    box.appendChild(line);

    if (!t.length && !s.length) {
      box.appendChild(el("p", "sa__ok", "Nothing outstanding. This page is done."));
      return;
    }

    var list = el("ul");
    t.forEach(function (node) {
      jump(list, "▸ " + (node.textContent || "").trim(), function () { return node; });
    });

    /* A SLOT is a comment, which cannot be scrolled to or outlined. Drop a
       visible chip in beside it so the hole has somewhere to point. Only in
       admin mode, and only ever added — never removed from the file. */
    s.forEach(function (slot) {
      var chip = el("b", "sa-slot", "SLOT: " + slot.label);
      if (slot.node.parentNode) {
        slot.node.parentNode.insertBefore(chip, slot.node.nextSibling);
      }
      jump(list, "▢ " + slot.label, function () { return chip; });
    });
    box.appendChild(list);
  }

  /* The home page picks its featured game from the date. Stepping the day
     here sets an offset that site.js reads, then reloads, so the preview runs
     through the real code path rather than a copy of it that could drift. */
  function gameOfTheDay(parent) {
    var card = document.querySelector("[data-game-of-the-day]");
    if (!card) return;

    var box = section(parent, "Game of the day");
    var shift = parseInt(read(STORE_DAY), 10) || 0;
    var when = new Date();
    when.setDate(when.getDate() + shift);

    var showing = card.querySelector("h2, h3");
    box.appendChild(el("p", null, "Showing: " + (showing ? showing.textContent.trim() : "—")));
    var day = el("p", shift ? "sa__bad" : "sa__note",
      when.toDateString() + (shift ? " (previewing, " + (shift > 0 ? "+" : "") + shift + "d)" : " (today)"));
    box.appendChild(day);

    var row = el("p", "sa__row");
    [["← Day", -1], ["Day →", 1]].forEach(function (pair) {
      var b = el("button", "sa__btn", pair[0]);
      b.type = "button";
      b.addEventListener("click", function () {
        write(STORE_DAY, String(shift + pair[1]));
        location.reload();
      });
      row.appendChild(b);
    });
    if (shift) {
      var back = el("button", "sa__btn", "Back to today");
      back.type = "button";
      back.addEventListener("click", function () { drop(STORE_DAY); location.reload(); });
      row.appendChild(back);
    }
    box.appendChild(row);
    box.appendChild(el("p", "sa__note",
      "Once the votes arrive this card shows the week's favourite instead, and the day stops mattering."));
  }

  /* Read-only. The endpoint is public and answers anybody; asking it what it
     thinks the week is saves opening the spreadsheet to find out. Nothing
     here votes, clears or writes. */
  function backends(parent) {
    var box = section(parent, "Poll backend");
    var endpoint = window.SchappiSite && window.SchappiSite.pollEndpoint;

    if (!endpoint) {
      box.appendChild(el("p", "sa__note",
        "Not configured. The poll and the leaderboards stay hidden. See docs/poll-setup.md."));
      return;
    }

    var status = el("p", "sa__note", "Asking…");
    box.appendChild(status);

    // The tally arrives later than the note below it, so it needs somewhere
    // of its own to land in or it turns up underneath.
    var tally = el("div");
    box.appendChild(tally);

    fetch(endpoint + "?week=" + encodeURIComponent(weekNow()))
      .then(function (r) {
        if (!r.ok) throw new Error(r.status + " " + r.statusText);
        return r.json();
      })
      .then(function (data) {
        status.className = "sa__ok";
        status.textContent = "Answering. Week " + (data.week || "?") +
          (data.stamp ? ", round " + data.stamp : "");
        var votes = data.votes || {};
        var ids = Object.keys(votes).sort(function (a, b) { return votes[b] - votes[a]; });
        if (!ids.length) {
          tally.appendChild(el("p", "sa__note", "No votes yet this week."));
        } else {
          var list = el("ul");
          ids.forEach(function (id) {
            list.appendChild(el("li", null, votes[id] + "  ·  " + id));
          });
          tally.appendChild(list);
        }
      })
      .catch(function (err) {
        status.className = "sa__bad";
        status.textContent = "No answer (" + err.message + "). The poll hides itself.";
      });

    box.appendChild(el("p", "sa__note",
      "Clearing the votes is a function in the Apps Script editor, signed in as you — not a button on a public page."));
  }

  // Same ISO week site.js sends, so the reply lines up with what the page did.
  function weekNow() {
    var d = new Date();
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
    var jan1 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    var week = Math.ceil(((t - jan1) / 86400000 + 1) / 7);
    return t.getUTCFullYear() + "-W" + (week < 10 ? "0" + week : week);
  }

  /* The three mistakes this site's layout invites: a relative internal link
     (they break, because pages sit at different depths), an image with no alt
     text, and an image that is not there at all. */
  function pageCheck(parent) {
    var box = section(parent, "Page check");
    var problems = [];

    Array.prototype.forEach.call(document.images, function (img) {
      var src = img.getAttribute("src") || "(no src)";
      if (!img.hasAttribute("alt")) {
        problems.push(["Image has no alt attribute: " + src, img]);
      }
      if (img.complete && img.naturalWidth === 0) {
        problems.push(["Image did not load: " + src, img]);
      }
    });

    Array.prototype.forEach.call(document.links, function (a) {
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || href.charAt(0) === "/") return;
      if (/^(https?:|mailto:|tel:)/.test(href)) return;
      problems.push(["Link is not root-relative: " + href, a]);
    });

    if (!problems.length) {
      box.appendChild(el("p", "sa__ok", "No missing alt text, no broken images, no relative links."));
    } else {
      var list = el("ul");
      problems.forEach(function (p) {
        jump(list, "⚠ " + p[0], function () { return p[1]; });
      });
      box.appendChild(list);
    }

    /* The cache-busters. They are per page and edited by hand, so a page left
       on an old number is easy to miss and shows a stale stylesheet. */
    var versions = [];
    Array.prototype.forEach.call(
      document.querySelectorAll('link[rel="stylesheet"][href*="?v="], script[src*="?v="]'),
      function (node) {
        var url = node.getAttribute("href") || node.getAttribute("src");
        versions.push(url.replace(/^.*\/([^/?]+)\?v=/, "$1 v"));
      }
    );
    if (versions.length) {
      box.appendChild(el("p", "sa__note", "Cache-busters here: " + versions.join(", ")));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
