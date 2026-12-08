# MAYBELLJETT website

Static site (HTML, CSS, vanilla JavaScript). No backend, no build step, no paid services.

## Images
Your three logos are already in `assets/logos/` (maybelljett-logo.png, vac-logo.png, wings-of-tomorrow-logo.png), with empty margins trimmed and nothing else changed. The light-background logos sit on a white plate on the dark site.

Still to add. Save files with these names (or edit the paths in `index.html`):

| File | Used for |
|---|---|
| `assets/images/hero.jpg` | Homepage hero background |
| `assets/aircraft/aircraft-1.jpg`, `aircraft-2.jpg`, `aircraft-3.jpg` | V.A.C. gallery (copy a `<figure>` block in `index.html` to add more) |
| `assets/images/wings-concept.jpg` | Wings of Tomorrow concept |
| `assets/images/flite-test-ez-flyer.jpg` | Flite Test EZ Flyer photo |
| `assets/images/cime.jpg` | C.I.M.E. artwork |

Until a file exists, the site shows a labelled placeholder naming the file it expects. Nothing is replaced with stock imagery, and images keep their original proportions. Keep each under about 500 KB (resize or compress) so pages load quickly.

## Add contact details
Email and telephone are set in the Contact section of `index.html`. Missing images are hidden on the live site. Add `?placeholders` to the web address to see where each image goes.

## Publish on GitHub Pages
1. Create a free account at github.com, click **New repository**, name it `yourusername.github.io` (or any name) and set it to **Public**.
2. Click **Add file > Upload files** and drag in everything from this folder (`index.html`, `css`, `js`, `assets`). Keep the folder structure, then commit.
3. Go to **Settings > Pages**. Under Source choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After a minute or two the site is live at `https://yourusername.github.io` (or `https://yourusername.github.io/repo-name/`).

File names on GitHub are case sensitive: `Hero.jpg` and `hero.jpg` are different files.

## Content notes
Future plans are presented as ambitions. No certifications, prototypes or achievements are claimed. Flite Test is named only as a prospective partner. C.I.M.E. is described as a proposal built on cooperation with existing Caribbean businesses.
