# Yong Xian – UI/UX Portfolio (React)

Personal portfolio for C390 Portfolio Development, Republic Polytechnic.
Built with **React 18** and **Vite**. Live at: https://auyongxian.github.io/C390_Portfolio_Development/

## Project structure

```
index.html                 Page shell (fonts, title). React mounts into <div id="root">.
vite.config.js             Build settings. `base` must match the GitHub repo name.
src/
  main.js                  Starts React.
  App.js                   Hash routing (#home #about #skills #projects #contact #p-<id>), header, footer, lightbox.
  utils.js                 ph() placeholder marker, <T> text helper, asset() path helper.
  styles.css               All styling (colour tokens at the top).
  data/
    site.js                Everything about you: bio, work experience, certificates, education.
    projects.js            The 3 projects + the floating screens on the home page.
    skills.js              The 8 skill areas and their proof.
  components/              Header, Footer, DraftBar, Lightbox, ProjectCard, Spotlight.
  pages/                   Home, About, Skills, Projects, ProjectPage (case study), Contact.
public/                    Images, videos, certificates and resume.pdf (copied as-is).
.github/workflows/deploy.yml   Builds and publishes the site on every push to main.
```

To change text, edit the files in `src/data/`. Wrap anything unfinished in `ph("...")`,
and set `SHOW_DRAFT_MARKERS = true` in `src/utils.js` to see those placeholders underlined.

## Put it on GitHub (browser only, no installs)

1. Open https://github.com/auyongxian/C390_Portfolio_Development (create it as a **public** repo with that exact name if it doesn't exist yet).
2. Click **Add file → Upload files**.
3. Unzip the zip on your computer, open the `yong-xian-portfolio` folder, select **everything inside it** and drag it onto the GitHub page.
   - The `.github` folder starts with a dot, so it may be hidden. On Windows: File Explorer → View → tick **Hidden items**. On Mac: press **Cmd + Shift + .** in Finder.
   - After uploading, the repo's top level should show `.github`, `public`, `src`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `README.md`. Not a single `yong-xian-portfolio` folder.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
6. Go to the **Actions** tab. Wait for "Deploy to GitHub Pages" to show a green tick (about 1 minute). If it ran before you changed the setting and failed, open it and click **Re-run all jobs**.
7. Open https://auyongxian.github.io/C390_Portfolio_Development/

## Run it on your own computer (optional)

Needs Node.js 18 or newer.

```
npm install
npm run dev      # opens a local preview with live reload
npm run build    # makes the production site in dist/
```

## Still to fill in

Some text is a placeholder guess (search for `ph(` in `src/data/`): Chagee duties, RP diploma name,
ITE course, and some project details. Several work photos in `public/img/work/` are from the internet;
replace them with your own photos when you can.
