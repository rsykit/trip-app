# Switzerland & Italy Trip — standalone app

A bilingual (English + 繁體中文) itinerary app that installs on your phone's home screen,
works offline, and saves your edits on the device.

## What's inside

| File | What it does |
|---|---|
| `index.html` | The whole app (layout, editing, saving) |
| `data.js` | The original itinerary: days, activities, hotels, flights |
| `img/` | Hero photo for each day |
| `icons/` | Home-screen icons |
| `manifest.webmanifest` | Makes it installable (name, icon, colors) |
| `sw.js` | Service worker: caches everything so it works offline |

## Deploy on GitHub Pages (free)

1. Create a new repository on GitHub, e.g. `trip`.
2. Upload **the contents of this folder** (not the folder itself) so `index.html` is at the top level.
   - Web: *Add file → Upload files*, drag everything in, commit.
   - Or terminal:
     ```bash
     cd standalone
     git init && git add . && git commit -m "Trip app"
     git branch -M main
     git remote add origin https://github.com/<your-username>/trip.git
     git push -u origin main
     ```
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
4. After a minute your app is live at `https://<your-username>.github.io/trip/`.

> Privacy: a GitHub Pages site can be opened by anyone who has the link, so treat the URL like a
> private link. The itinerary in `data.js` is on the site; your later edits are not (they stay on your phone).

Other free hosts work the same way — just upload this folder: Netlify, Cloudflare Pages, Vercel.

## Install on your phone

- **iPhone:** open the link in **Safari** → Share → **Add to Home Screen**.
- **Android:** open the link in **Chrome** → ⋮ menu → **Install app** / **Add to Home screen**.

Open it once while online so it can cache the photos; after that it works offline
(handy on trains and up Mount Titlis).

## Using it

- **Edit** (top bar) turns on editing: add/edit/delete/reorder activities, edit a day, add or remove
  a day (optionally shifting later days, hotels and flights), change a day's photo, edit hotels and flights.
- **Bookings** tab lists everything still to book and everything booked.
- **Undo** reverses your last change. **Reset** goes back to the original itinerary in `data.js`.
- **Backup / Restore** (in Edit mode): Backup saves a `.json` file of your current trip.
  Send it to your mom (AirDrop, WhatsApp, email); she opens the app, taps **Restore**, and picks the file.

Edits are saved in the phone's browser storage for this site. Deleting the app's website data
(or Safari's "Clear History and Website Data") erases them, so make a Backup before you do that.

## Updating the app after you change files

1. Edit `data.js` (or anything else) and push again.
2. In `sw.js`, bump the cache name (`trip-v1` → `trip-v2`) so phones pick up the new files.
3. Phones that already have edits keep their own copy; tap **Reset** to load the new `data.js`.

## Next step (optional): live sync

To have edits show up on both phones automatically, replace `kvGet`/`kvSet` in `index.html`
with reads/writes to a free database such as Firebase Firestore or Supabase.
