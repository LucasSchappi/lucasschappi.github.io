#!/usr/bin/env bash
#
# Idiocy is not published from this project any more.
#
# It lives at https://idiocy.schappistudios.com/, served from its own host,
# and schappistudios.com/idiocy/ is only a redirect pointing there. This
# script used to copy ~/code/chat/chat.html into idiocy/index.html and publish
# it; doing that now would overwrite the redirect with a stale copy of the app
# every time it ran, so it does nothing instead.
#
# To update Idiocy, deploy chat.html to whatever serves the subdomain.
set -euo pipefail

cat <<'MSG'
Idiocy is no longer published from this project.

  the app       https://idiocy.schappistudios.com/   (its own host)
  this project  https://schappistudios.com/idiocy/   (redirect only)

Updating chat.html here would replace that redirect with an old copy of the
app, so this script stops rather than doing harm. Deploy chat.html to the
host that serves the subdomain instead.
MSG
