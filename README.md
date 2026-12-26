# Schappi Studios — website

Static site. No build step, no dependencies, no framework. Plain HTML, one
stylesheet, one script. Edit the `.html` files directly.

## Run it locally

    python3 -m http.server 8000

Then open <http://localhost:8000>. Use a server rather than double-clicking the
files — relative paths and the flight-sim iframe behave differently over
`file://`.

## Files

    index.html                   Home, served at /
    games/index.html             /games
    about/index.html             /about
    privacy/index.html           /privacy
    unlock/index.html            /unlock - redeem a code
    idiocy/index.html            /idiocy - redirect to idiocy.schappistudios.com
    annoyance/                   /annoyance - hidden, reached with a code
    home/index.html              /home - a redirect to /, nothing else

    games/flight-sim/index.html   /games/flight-sim, the page about it
    games/flight-sim/play/        the flight sim itself. One file, no build step.
    games/god-sim/                /games/god-sim, built from ../god-sim (below).

    assets/css/site.css           Every visual decision on the site
    assets/js/site.js             Nav, playable embeds, video, lightbox, forms
    assets/js/admin.js            Admin mode, loaded only when it is asked for
    assets/img/                   favicon.svg, screenshots

Every page except the home page lives in a directory of its own and is called
`index.html`, so the URL is the folder name with no extension: `/games`, not
`/games.html`. Any static host serves it this way with no configuration.

Because the pages sit at different depths, **all internal links and asset paths
are root-relative** (`/assets/css/site.css`, `/games/`). A relative path would
resolve against the folder the page is in and break. The repo is
`lucasschappi.github.io`, a user site, so the site root really is `/`.

The header and footer are duplicated in each page rather than templated. There
are five real pages; a change to the nav is five edits. That is cheaper than
adding a build step.

## The theme

Plain and light on purpose. System font stack, white background, one blue
accent, modest heading sizes. **No web fonts are loaded** — the only external
request the whole site makes is the Fire Arcade link, and Three.js on the
flight-sim page.

All theming lives in the `:root` block at the top of `site.css`:

    --bg, --bg-2, --bg-3          backgrounds, lightest to darkest
    --text, --text-2, --text-3    text, strongest to faintest
    --border, --border-2          hairlines and stronger edges
    --accent, --accent-dark,      the blue, its hover state, its tint
    --accent-bg
    --wrap                        content width (1080px)
    --radius                      corner rounding (8px)

Change the accent in one place and the whole site follows. Don't hard-code
colours further down the file.

## The two kinds of blank

**`<!-- SLOT: ... -->`** — an empty region waiting for content (a screenshot, a
set of links). Invisible in the browser.

**`<span class="todo">[...]</span>`** — copy that hasn't been written. Renders
as a yellow highlight so you can spot it on the page. Delete the wrapping
`<span>` when the real words go in. When no yellow remains, the page is done.

Still outstanding:

    games/       [what the player does]  ×2 (Turret Showdown, Sheep and Tree World)
    privacy/     [last updated date]

## Admin mode

An authoring overlay, for you rather than for visitors. Add `?admin` to any
URL to switch it on; it stays on from then on, across pages, until `?admin=off`
or the **Turn off** button in the panel. A small panel appears bottom right.

    http://localhost:8000/games/?admin

It shows, for the page you are looking at:

- **What is unfinished** — every `[...]` todo and every `SLOT:` comment on the
  page, counted and listed. Click one to scroll to it and outline it. SLOTs are
  comments and so cannot be pointed at, so admin mode draws a blue chip beside
  each one; that chip exists only while admin mode is on. When both counts read
  zero, the page is done.
- **Game of the day** — which game the date landed on, with arrows to step a
  day forward or back and see what tomorrow shows. It sets an offset that
  `site.js` reads and reloads, so the preview runs through the real selection
  code rather than a second copy of it that could drift.
- **Poll backend** — whether the endpoint is answering, which week and round it
  thinks it is, and the current tally. Read-only.
- **Page check** — images with no `alt`, images that did not load, and internal
  links that are not root-relative. That last one is the mistake this site's
  directory layout invites, and it does not always show up on the page you are
  editing.

### It is not a login

It cannot be one. The site is static files on a CDN with no server behind it,
so any check written in the browser is a check a browser can be told to skip.
Rather than pretend otherwise, admin mode is built so that it has nothing worth
protecting: it only reads the page already on your screen and the poll API,
which answers anybody who asks, and **it writes to nothing**. A stranger who
finds `?admin` sees their own copy of a page they were already looking at.

So do not add anything to it that a visitor should not do. Clearing the votes
or resetting a board is a function you run in the Apps Script editor, signed in
as yourself — that is a real permission, and it stays there. See
`docs/poll-setup.md`.

`assets/js/admin.js` holds all of it and is fetched only when admin mode is on,
so an ordinary visitor downloads none of it. Its styles live in that file
rather than in `site.css` — the one deliberate exception to "all theming lives
in site.css", so the stylesheet every visitor loads carries no weight for a
tool only you open.

### Writing a game one-liner

Say what the player *does*, in concrete verbs and real nouns, under about
fifteen words.

> Good: "Fly a light aircraft over procedurally generated mountains and coast."
> Dead: "An immersive journey of exploration and discovery."

Avoid *immersive, unique, crafted, experiences* and *we believe* — every studio
site uses them, so they carry no information.

## Game of the day

The home page features one game, chosen by the date rather than by a server:
`assets/js/site.js` counts whole days since the epoch and takes that modulo the
length of its `GAMES` list. Everyone opening the page on the same day sees the
same game, and it changes at local midnight.

The markup in `index.html` already contains a complete, working entry, so the
section is correct with JavaScript switched off; the script only ever swaps one
real entry for another. To add a game, add an object to `GAMES` and make sure
its image exists.

## Game of the week poll

Off by default. `POLL_ENDPOINT` at the top of the poll block in
`assets/js/site.js` is empty, so the section stays hidden; it also hides itself
if the endpoint stops answering, which means a missing or broken backend shows
nothing rather than an empty poll.

Turning it on is one line, once an endpoint exists. `docs/poll-api.md` has the
contract it expects and a Lambda that satisfies it.

## Unlock codes

Codes are free and belong to the whole site, not to one page. Redeem one at
**`/unlock/`** — linked from the footer of every page — or in the small box on
the flight sim page, which is the same form. There is nothing to buy, and no
account.

Once a code is in, a **Premium** badge sits in the header on every page. It is
built by `site.js` rather than written into the markup, because it depends on
what is in that browser: a badge in the HTML would flash up for people who have
no code, before script could take it away again. Below 380px the word gives way
to just the star, so it never crowds the menu button.

The unlock is stored per browser, so it travels with neither the account (there
isn't one) nor the device. Redeeming again elsewhere is the way to have it
elsewhere.

What a code currently opens is all in the flight sim — every challenge on any
day, plus early access. Anything else can hook into it by calling `unlocked()`,
which is available everywhere `site.js` runs.

The codes that work now:

    744462      unlocks Premium
    519496      unlocks Premium
    803320      unlocks Premium
    ANNOYANCE   unlocks nothing; opens /annoyance/

Spacing and case do not matter — `744 462` and `annoyance` both work. To add
one, put the SHA-256 of its uppercased letters and digits in `CODES` at the
top of `site.js`:

    printf %s 744462 | shasum -a 256

A value that is a name (`"Premium"`) unlocks. A value like
`{ go: "/annoyance/" }` sends whoever typed it to that page instead.

### /annoyance/

A straight copy of `lucasschappi.github.io/lego-presence` (source:
`~/code/presence`), web files only. It is not linked from anywhere and is
marked `noindex`, so the code is the only way in. If lego-presence changes,
copy its `*.html`, `style.css`, `common.js` and `config.js` over again and
re-add the `noindex` line to each page.

They are hashed so that reading the source does not hand over the list. That is
the only thing the hashing does. Someone who wants in without a code can set
the flag in devtools, and there is no way to stop them on a static site — the
same limit [admin mode](#it-is-not-a-login) has. It costs nothing, because the
one thing worth protecting is protected somewhere else. See below.

### Picking what to fly

The flight sim opens on a menu: **free flight**, or **challenges**. The
challenge screen lists all six, with today's marked as the one that counts.

Choosing does not reload the page. The landscape is one endless field of
noise and the seed only decides whereabouts in it you are standing, so a
different challenge means new coordinates and the same terrain tiles filled
in again -- plus its own furniture (the bullseye, the gates) and its own
leaderboard. `changeTo()` in the play page does all of it, and puts the
choice in the address with `replaceState` so a reload or a shared link still
lands on the right thing.

Arriving with `?challenge=` already says what is being flown, so the menu is
skipped.

### A challenge only counts on its own day

The rule, in the game itself: **a score is only posted for the challenge whose
day it is.** Anything else is a practice run. It plays identically, the banner
turns amber and says PRACTICE, and nothing reaches the board.

This is not about codes. The game decides it from the date, so an unlocked
pilot and someone who simply typed `?challenge=glide` into the address bar are
treated the same. `?try` mode is the same. Every route to the board goes
through `submitCrash`, which is where the test lives.

The reason is the map. A challenge map comes from `dayHash(chalId + ':' +
CHAL_DAY)`, so flying Dead Stick on a Thursday is flying a map nobody else will
ever see, and the time it earned would land in the same table as times set on
the Tuesday everyone shared. It would also give anyone who can reach every
challenge seven attempts a week at each board while everyone else gets one.
That is the same argument the code already makes against `?seed=`: pick your
own terrain and the table becomes a fiction.

So the unlock opens the door and changes nothing about the scoring. That is
deliberate — it is what keeps a free code from being worth cheating for.

### Early access

A challenge marked `early: true` in `CHALLENGES` is finished and playable, but
is not in the rota yet, so only a code finds it. It shows in an Early access
block on the flight sim page; without a code that block just says how many are
waiting. It cannot score either, for the reason above — it is not any day's
challenge, which is the right answer for something still being judged.

To put one out:

1. Build it in `games/flight-sim/play/index.html` under a new id.
2. Add it to `CHALLENGES` in `site.js` with `early: true`.

To release it, drop the flag and add the id to `CHAL_ORDER`.

Nothing is flagged early right now — the mechanism is there, waiting for the
next challenge.

### Scenery

Everything on the land comes from the seed, in `games/flight-sim/play/index.html`:

- **The land.** `rawHeight` is the old mountain noise plus two slow swells: one
  squashes some regions into plains, the other sinks some into open sea.
  `heightAt` is that, flattened under towns, cities and the airfield (`FLATS`).
- **What covers it.** `wetness` picks forest, farmland or grassland. The
  terrain shader draws the fields, hedges and furrows per pixel.
- **What stands on it.** `planWorld` chooses the sites; `buildScenery` builds
  them. Each thing is catalogued once, at its spot in the repeating tile, and
  `updateScenery` shows the copies near the aeroplane.
- **What you can hit.** Buildings and ships are in `obstacles`.
  `obstacleTopAt` counts a roof as ground, and a wall is always a crash.

Changing any of this changes every challenge map, so it is best done just
after midnight UTC, before anyone has set the day's scores. On the Checkpoint
Run no city is built within 2.3 km of the start, because the gates circle it
at about 1.2 km.

## The playable embed

`games/index.html` embeds the flight sim without loading it up front. The markup:

    <div class="play-embed" data-play="/games/flight-sim/" data-play-title="3D Flight Sim">
      <div class="play-embed__stage">
        <img class="play-embed__art" src="assets/img/flight-sim.jpg" alt="">
        <div class="play-embed__poster">
          <a class="btn play-embed__start" href="/games/flight-sim/">Play in your browser</a>
          <p>Runs in the page — nothing to install.</p>
        </div>
      </div>
      <div class="play-embed__bar">
        <p class="play-embed__keys">...controls...</p>
        <div class="btn-row">
          <a class="btn btn--ghost btn--sm" href="/games/flight-sim/" data-fullscreen>Fullscreen</a>
          <a class="btn btn--ghost btn--sm" href="/games/flight-sim/">Open on its own</a>
        </div>
      </div>
    </div>

Both controls are ordinary links to the standalone game. `site.js` intercepts
the click and builds an `<iframe>` instead — so a visitor who never plays
downloads nothing but the poster image, and a visitor whose JavaScript fails
still gets the game rather than a dead button. To add another playable game:
drop a self-contained HTML file in `games/`, copy the block, and change
`data-play`, the `href`s, the poster and the controls line.

The `?v=` on the stylesheet and script URLs is a cache-buster. Bump it when you
change `site.css` or `site.js` and a browser insists on an old copy.

### Rebuilding God Sim

`games/god-sim/` is compiled output, not source. The source lives in the
separate `god-sim` project. Vite defaults to absolute `/assets/...` paths, which
break in a subdirectory, so build with a relative base:

    cd ../god-sim
    ./node_modules/.bin/vite build --base=./ --outDir=/tmp/godsim --emptyOutDir
    rm -rf ../SchappiStudios/games/god-sim
    cp -R /tmp/godsim ../SchappiStudios/games/god-sim

Never edit anything under `games/god-sim/` by hand — the next build overwrites
it.

### Rebuilding Whint

`projects/pixel-wilds/` is the first version, kept as it was: do not rebuild it.

`projects/whint/` is compiled output too. The source is the separate `pixel`
project. The whole game runs in the visitor's browser and saves there, so there
is no server to look after. Playing with friends is peer to peer, falling back to
Idiocy's relay, like 3-player chess:

    cd ../pixel
    npm run build:web
    rsync -a --delete dist-web/ ../SchappiStudios/projects/whint/

## The God Sim beta

`games/god-sim-beta/` is the same thing built from newer source, put somewhere
it can be tried before it replaces the real one. Nothing links to it and it
carries `noindex`, so the address is the only way in:

    https://schappistudios.com/games/god-sim-beta/

Build it the same way, with the other destination:

    cd ../god-sim
    ./node_modules/.bin/vite build --base=./ --outDir=/tmp/godsim --emptyOutDir
    rm -rf ../SchappiStudios/games/god-sim-beta
    cp -R /tmp/godsim ../SchappiStudios/games/god-sim-beta

Then put the `noindex` line back in its `<head>` — a build overwrites it.

When it is good enough, it becomes the real one: copy `god-sim-beta` over
`god-sim`, drop the `noindex`, and delete the beta so there is only one.

The sim needs keyboard focus, which an iframe only gets after a click. It
starts on click as well as on Space, so one click both focuses and launches it.

## Content rule

Only work Schappi Studios actually made goes on this site.

Fire Arcade hosts many games written by other people. Fire Arcade *itself* is
studio work and belongs here; the third-party games it hosts do not. Listing
them as studio output would be untrue, and advertising hosted copies of
commercial games invites takedown notices.

## Screenshots

Every `.card__art` and `.frame` still holding a `SLOT:` comment is a grey box.
Filling them in is the single biggest visual improvement left. Drop images in
`assets/img/` and replace the comment:

    <div class="card__art">
      <img src="assets/img/thing.jpg" alt="what is happening in the shot"
           width="1600" height="1000" loading="lazy" decoding="async">
    </div>

Roughly 16:10 for card art, 16:9 for `.frame`. Export around 1600px wide as
JPEG — these are decoration, not downloads.

## Forms

The newsletter form (`index.html`)
have an empty `action=""`. While it is empty, `site.js` intercepts the submit
and shows a note instead of navigating, so nothing silently vanishes.

To connect one, point `action` at a form provider (Formspree, Buttondown,
Netlify Forms) and set the method it asks for. **Write the privacy policy
before turning on the email form** — collecting addresses without one is not
something to leave until later.

## Deploying

Push to `main`. GitHub Pages serves the repo root; there is nothing to build.
Netlify, Vercel and Cloudflare Pages all work the same way if you ever move.

The URLs are extensionless because of the directory layout above, not because
of any host rewrite rule, so they survive a move between hosts unchanged.

## Accessibility notes worth not breaking

- Skip link is the first focusable element on every page.
- The current page carries `aria-current="page"` in the nav.
- The nav toggle keeps `aria-expanded` in sync.
- Every input has a visible `<label>` or an `aria-label`.
- Animation is disabled under `prefers-reduced-motion`.
- The mobile nav fades and scales rather than sliding in from off-screen. A
  fixed element translated off-canvas escapes `overflow-x: hidden` and gives
  phones a phantom horizontal scroll. Don't reintroduce `translateX` there.
