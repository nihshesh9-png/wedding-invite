# Wedding Invitation

A static, no-build wedding invitation website. Share one link and anyone can open it on their phone.

## Customise
1. Edit `js/config.js`. Names, date, invitation letter, families, events, venue, gallery and contacts all come from this one file.
2. Photos live in `assets/img/` (`hero.jpg`, `e1.jpg`–`e5.jpg`). Replace them with your own or edit the `gallery` list in the config.
3. Background music is `assets/background-music.mp3` (set `music` in the config). Guests start it by tapping the ribbon.
4. Guests post blessings that everyone with the link can see (`api/wishes.js`). On Vercel, connect a private Blob store to the project, otherwise wishes cannot be saved. "Accept Invitation" opens the guest's WhatsApp with a ready message to `rsvp.whatsapp`; you hear from them once they press Send. Every accepted name is also saved privately under `accepted/` in the Blob store (`api/accept.js`), even if they do not press Send.
5. Personal greeting: add `#name` to a guest's link, e.g. `https://your-site.vercel.app/#sharma-family` shows "Dear Sharma Family".

## Preview locally
    python3 -m http.server 8000   # then open http://localhost:8000

## Publish on Vercel (free)
1. Push this repo to GitHub.
2. Go to vercel.com → Add New → Project → import `wedding-invite`.
3. Framework preset: **Other**. Leave build command and output directory empty. Click Deploy.
4. Share the `https://<project>.vercel.app` link. Every push to the deployed branch redeploys it.
