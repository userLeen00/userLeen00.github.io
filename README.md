# The Road Ahead — Portfolio

A portfolio drawn as a roadmap of life goals: media, IT and web, StockNest, and on the horizon, a personal AI assistant.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Edit your content

Everything on the page comes from the `PROFILE` object at the top of [`script.js`](script.js):

| Field | What it controls |
| --- | --- |
| `firstName`, `location`, `study`, `tagline` | Hero text |
| `craft` | The three discipline cards (Media, IT, Web) |
| `road` | Roadmap milestones. `status` is `"done"`, `"now"` or `"next"`; `progress` is 0–100 |
| `work` | Project cards. Set `link` to a real URL; `wide: true` makes a card full width |
| `socials` | Contact buttons. Replace the placeholder URLs with your own |
| `narrator` | What Mini Leen says in each scene (first line on arrival, next lines when tapped) |
| `reels` | Screening Room videos (see below) |
| `awards` | Awards & Honors: certificate, story, crew and a swipeable photo deck (see below) |
| `stills` | Extra photos for the Stills gallery (see below) |
| `credits` | The end-credits roll |
| `github` | GitHub username; repos load live from it (hide some with `HIDE_REPOS`) |

Add or remove milestones freely; the road redraws itself around them.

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

- The camera prints the photos listed in `camera.roll`, and `camera.portrait` is the photo on the opening screen (both near the top of `script.js`).
- Write the story on the back of any photo by adding `note: "..."` to it.
- `stamp` on an award is the orange date on its photos. Add `date: "18 SEP 2026"` to one photo to change only that one.
- The album makes one page per award by itself, using its first four photos.
- After changing `styles.css` or `script.js`, change the `?v=` number in `index.html` so visitors get the new version right away.
