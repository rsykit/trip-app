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
| `firebase-config.js` | Your Firebase project settings for live sync (`null` = sync off) |
| `firestore.rules` | Database security rules to paste into the Firebase console |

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
2. In `sw.js`, bump the cache name (e.g. `trip-v3` → `trip-v4`) so phones pick up the new files.
3. Phones that already have edits keep their own copy; tap **Reset** to load the new `data.js`.

## Live sync between phones (Firebase)

Edits can sync live between everyone on the trip. It's free (Firebase's Spark plan; no card needed).

### One-time setup (about 5 minutes)

1. Go to <https://console.firebase.google.com> → **Create a project** (any name; Google Analytics can be off).
2. In the project: **Build → Firestore Database → Create database** → pick a location near you
   (e.g. `asia-east2` Hong Kong) → start in **production mode**.
3. Open the **Rules** tab, replace everything with the contents of `firestore.rules`, and click **Publish**.
4. **Project settings** (gear icon) → **Your apps** → click the **`</>`** (Web) icon → give it a name →
   **Register app**. Copy the `firebaseConfig = { ... }` values it shows.
5. Paste them into `firebase-config.js` (replace `null` with the object), commit and push.

### Sharing the trip

1. Open the app → **Share** → **Start sharing this trip**. This uploads the trip on your phone
   and gives you a link like `https://…/?trip=Xy3…`.
2. Send that link to everyone else. When they open it, their app switches to the shared trip.
3. On iPhone, open the link in **Safari** and then *Share → Add to Home Screen*, so the home-screen app
   remembers the trip. If someone already added the app before getting the link, they can tap
   **Share → Join a shared trip** inside the app and paste the link.

How it behaves:

- Changes show up on the other phones within a second or two. The top bar shows *Synced ✓*.
- Offline (trains, mountains), edits are saved on the phone and upload when it's back online.
- Each day syncs separately, so two people editing different days at the same time both keep their changes.
  If two people edit the *same* day at the same moment, the last save wins for that day.
- Anyone with the link can view and edit, so only send it to people on the trip.
- **Share → Stop syncing on this device** takes a phone off the shared trip, keeping its current copy.
- Backup / Restore / Reset still work. Restore and Reset change the shared trip for everyone.
