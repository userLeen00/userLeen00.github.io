# The Road Ahead — Portfolio

Leen Shannak's portfolio: media on one side, computer science on the other, and one road through both. Live at https://userleen00.github.io

![The opening screen](docs/screenshot.jpg)

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## The files

| File | What it is |
| --- | --- |
| `content.js` | **Edit this one.** Every word, photo, date, name and link |
| `index.html`, `script.js` | The main page |
| `projects.html`, `work.js` | The projects page |
| `certificates.html`, `awards.js` | The certificates page |
| `sound.js`, `assets/sounds/` | Music, camera sounds, and the sound button |
| `htumun.html`, `mun.js` | The HTUMUN page |
| `core.js` | Shared by every page: photo viewer, reveal on scroll |
| `assets/photo-sizes.js` | Width ÷ height of each photo. Optional for new photos |

## Edit your content

Everything comes from the `PROFILE` object in [`content.js`](content.js):

| Field | What it controls |
| --- | --- |
| `firstName`, `location`, `study`, `tagline` | Opening screen |
| `camera` | `roll` is the list of photos that shuffle, `every` is the number of seconds |
| `worlds` | The two big panels, Media and IT, Web & Software |
| `years` | First, second and third year: the titles on the road and the signs |
| `road` | The road. `year` says where the stop goes (1, 2 or 3). `kind` is `"media"` (pink) or `"tech"` (lilac); `pics` appear beside the card, or write a `note` |
| `work` | Project cards. `shots` are the screenshots |
| `reels` | Screening room videos, in order. `feature: true` is the big one on top, `top: true` goes right under it, `tall: true` is for vertical ones |
| `awards` | Every event: certificate, story, people and photos. The album, the stills and the HTUMUN page all read from here, in this order |
| `narrator` | What Mini Leen says |
| `credits`, `socials` | The end of the page |

## The sound

Browsers only allow sound after a click, so the opening screen asks first. The button in the menu turns everything on and off, and the site remembers the choice.

- To change the music, replace `assets/sounds/music.mp3`. Use music you are allowed to publish.
- The volumes are in the `VOL` line at the top of `sound.js`.
- A video with `feature: true`, and a road stop with a `clip`, play by themselves when you scroll to them (only if the sound is on).
- Where the sounds come from: `assets/sounds/CREDITS.txt`. All are public domain.

## Add your videos

- **Small files:** put the `.mp4` in `assets/videos/` and set `src: "assets/videos/my-film.mp4"`. GitHub rejects files over 100 MB, so keep each one well under that.
- **Large files:** upload to YouTube (Unlisted works) or Vimeo and set `embed: "https://www.youtube.com/embed/VIDEO_ID"`.
- Google Drive links only play for visitors if the file is shared as "Anyone with the link". Use `embed: "https://drive.google.com/file/d/FILE_ID/preview"`.

## Add awards and their photos

Each award gets a folder in `assets/awards/` holding a straightened `certificate.jpg` and its event photos. Then add an entry to `awards`:

```js
{
  title: "HTU Media Best Recap Competition",
  issuer: "HTU Media", role: "Winner", date: "2026",
  badge: "Winner",                       // label on the certificate
  certificate: "assets/awards/media/certificate.jpg",
  story: ["What the competition was.", "What you made and learned."],  // one paragraph per string
  // no certificate? use cover: "photo.jpg" and coverCaption: "..." instead
  crew: ["Leen Ayasra"],                 // people you worked with; hidden when empty
  projectsTitle: "Where I've volunteered", // optional list with its heading
  projects: [{ name: "HTUMUN ’26", role: "Deputy Head of Media" }],
  thanks: { name: "Eng. Muna Saadeh", text: "for helping me." }, // optional
  // tall photo? add focus: "50% 75%" to a photo to choose the part the stack shows
  photos: [                              // the swipeable deck; leave [] for none
    { src: "assets/awards/media/photo-1.jpg", caption: "Receiving the certificate" },
  ],
}
```

Visitors swipe or drag the front photo (or use the arrows or arrow keys) to send it to the back of the deck. Tapping a photo or certificate opens it full screen.

## Add photos to Stills

Stills is a gallery for any photo. Put images in `assets/stills/` and list them:

```js
stills: [{ src: "assets/stills/set-day.jpg", caption: "On set" }],
```

All award photos also appear there while `includeAwardPhotosInStills` is `true`.

## Mini Leen

The narrator character (from the leen-buddy app, with rings added) lives inline in `index.html` inside `#character`. She waves in the hero and credits, takes photos in Craft, Screening Room and Stills (tap her for a flash), and tucks her speech bubble away after a few seconds.

## Preview locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Publish on GitHub Pages

1. Create a repository on GitHub, for example `your-username.github.io` (your site will be at `https://your-username.github.io`) or any name (site at `https://your-username.github.io/repo-name`).
2. Push these files to it:

   ```bash
   git init
   git add .
   git commit -m "Launch portfolio"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `root` → Save**.
4. After a minute your site is live at the URL shown on that page.

## My camera and photo album

- The camera prints the photos listed in `camera.roll`, and `camera.portrait` is the photo on the opening screen (both near the top of `content.js`).
- Write the story on the back of any photo by adding `note: "..."` to it.
- `stamp` on an award is the orange date on its photos. Add `date: "18 SEP 2026"` to one photo to change only that one.
- The album makes the pages by itself: the story first, then as many pages as the photos need. The certificate always comes first.
- After changing `styles.css` or any `.js` file, change the `?v=` number in `index.html` so visitors get the new version right away.
