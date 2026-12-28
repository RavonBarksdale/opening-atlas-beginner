# Opening Atlas

A standalone guide to 24 chess openings. Start with one lesson, play the moves on the board, and open the map to compare legal replies from the same position.

## Review locally

With Node.js 22.12 or newer, run these commands from the repository root. There are no packages to install.

```sh
node --test
node scripts/preview.mjs
```

- [Start a lesson](http://127.0.0.1:4180/opening-atlas-beginner/)
- [Explore the opening map](http://127.0.0.1:4180/opening-atlas-beginner/#map)

Choose a branch, step back and try another move. The board, turn and available replies should change together. The local server takes a snapshot when it starts. Stop it with Ctrl+C and restart after edits. To select a different port, pass the number after the script name.

## Repository layout

- `docs/` holds the complete static site, including all images, fonts, rules, lessons and third-party notices. The entry point is `docs/index.html`.
- `tests/` checks the lessons, map positions and loading under a project URL.
- `scripts/preview.mjs` serves only the static site on the loopback interface. There is no production server to run.

The public files are a byte-for-byte copy of the beginner preview at the time of export. The empty `docs/.nojekyll` file is for GitHub Pages. Keep the attribution page and bundled licenses with the site. No Git history or hosting configuration from the original site is included.

## Optional publication after approval

Use a new, empty repository such as `opening-atlas-beginner`. Keep Pages disabled while reviewing the source. Importing the repository and making the site public are separate decisions.

After approving publication, open **Settings → Pages → Build and deployment** in the new repository. Choose **Deploy from a branch**, then **main** and **/docs**. Saving this setting starts publication. Later changes to that source can update the live site automatically.

Treat the Pages site as public, even with private source. Check [GitHub Pages requirements](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for your plan and organization.

No custom workflow, API key, server database or runtime secrets are required. On another static host, serve the contents of `docs/` with a trailing slash on the base URL and the JavaScript MIME type for `.mjs` files.
