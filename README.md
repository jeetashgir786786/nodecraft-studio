# NodeCraft Studio website

## Open it on your laptop
Double-click `index.html`. Nothing to install.

## Change the words or add a project
1. Open `source/content.mjs`. Every sentence on the site is in that file.
2. To add a project, copy one `{ slug: ... }` block in `projects` and edit it.
   Put its pictures in `assets/img` as `<slug>-1.webp`, `<slug>-2.webp`, one for each entry in `images`.
3. To add a client review, add a line to `reviews`. The section appears on its own.
4. Install Node.js once (nodejs.org), then run: `node source/build.mjs`

Do not edit the files in `projects/` by hand. The build writes over them.

## Put it online with GitHub Pages
1. On github.com create a new public repository, for example `nodecraft-studio`.
2. Choose "uploading an existing file" and drag in everything from this folder, then commit.
   Also add the hidden file `.nojekyll`. If you cannot see it, choose Add file > Create new file and name it `.nojekyll`.
3. Open Settings > Pages. Under "Branch" pick `main` and `/ (root)`, then Save.
4. After a minute or two the site is live at `https://<your-username>.github.io/nodecraft-studio/` (this one now uses https://nodecraftstudio.dev).

## Add your own domain later
1. Buy the domain, then type it in Settings > Pages > Custom domain. GitHub shows the DNS records to copy to your domain seller.
2. Turn on "Enforce HTTPS" when it becomes available.
3. Set `url` at the top of `source/content.mjs` to your address, run the build and upload again. Link previews then show your logo and images.

## Change the animations
The readable code is in `source/js`. In the `source` folder run `npm install`, then `npm run scripts`.

Font: Archivo (SIL Open Font License). Animation: three.js (MIT) and GSAP.
