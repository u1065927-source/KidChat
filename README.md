# KidChat Bundle

Files included in this zip:
- `index.html` — Complete KidChat PWA (Demo Mode + Firebase Realtime Database, custom profiles with optional PINs, Family & Friends room, 1-on-1 DMs with unread dots, persistent login, Parent Controls + Bedtime Lock, new-message-only notifications).
- `manifest.json` — PWA manifest for "Add to Home Screen" / standalone install.
- `firebase-messaging-sw.js` — Service worker for background/closed-app FCM notifications.
- `worker.js` — Cloudflare Worker (free tier) for sending FCM v1 wake-up push notifications on new messages only.
- `database.rules.json` — Starter Firebase Realtime Database rules requiring anonymous/authenticated sign-in.

## Quick Upload (GitHub Pages)
1. Upload `index.html`, `manifest.json`, `firebase-messaging-sw.js`, and `database.rules.json` to your GitHub Pages repository root.
2. Paste your `firebaseConfig` (and optional `VAPID_KEY` / `CLOUDFLARE_WORKER_PUSH_URL`) into `index.html` and `firebase-messaging-sw.js`.
3. Enable **Anonymous** sign-in in Firebase Console -> Authentication -> Sign-in method.
4. Apply `database.rules.json` in Firebase Console -> Realtime Database -> Rules.
