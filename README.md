# Caradama World

A pixel-art travel game built with React, TypeScript, Vite and Phaser. Explore the towns, follow the river, climb the mountain and walk along the waterfront. Use arrows or WASD to move, E or Space to interact, M for the map, and Escape to return. Select a memory or a vehicle directly to visit it.

Walk or tap to explore the piers in Malvern. The autumn waterfront links Baltimore and Philadelphia on foot. Take the steps behind the lamps to reach the lower boardwalk. The car still runs both ways.

There are 15 original companions. Approach a glowing creature in town or on New Year’s Eve. During the drive, turtle crossing or mountain ride, tap a passing friend or press E when the prompt appears. Both directions offer the same encounter. Skipping a trip leaves any missed friend available for another visit. Click Adam or press B to open the backpack. Choose a friend to follow you in town and on New Year’s Eve, or select it again to hide it. Discoveries and the active choice are saved in this browser.

## Development

Use Node.js 22 or newer. Run `npm ci` and `npm run dev`. The public checkout starts with sample data and substitute cover art. Run `npm run build` for a local production build. For local albums, run `npm run local` with Python 3 available. The managers run only on loopback. See [album setup](docs/MEMORY_CONTENT.md).

## Invitation release

The `gh-pages` branch is a static, encrypted-album release. The public site address alone displays an invitation notice. The full link includes a private fragment used by Web Crypto in the player's browser. Anyone with the complete invitation can view and save the photos. Never put it in source control, a public issue, a log, or a link shortener.

To update on the owner's computer, keep the local albums, cover, three data files and the existing key. Use `npm run gift` and `node scripts/check-gift.mjs`. Publish only the contents of `work/gift/` to the root of the Pages branch. The normal local build is unsuitable for publication. Never publish the project directory, `.private`, `.albums`, the management services or original photos. The public source branch contains no decryption key. The URL stays the same when the site address and key stay the same. Older encrypted versions may remain in Git history.

Local-only inputs include `public/assets/title.png`, `src/data/malvern.json`, `src/data/autumn.json` and `src/data/finale.json`. Their data layout is shown in `src/example.json`. The release builder reads the selected, resized photos in `.albums` and does not copy the inbox. Back up these inputs and `.private/invitation.key` separately.
