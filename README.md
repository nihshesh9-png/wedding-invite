# Wedding Invitation

A static, no-build wedding invitation website. Share one link and anyone can open it on their phone.

## Customise
1. Edit `js/config.js`. Names, date, invitation letter, families, events, venue, gallery and RSVP all come from this one file.
2. Photos live in `assets/img/` (`hero.jpg`, `g1.jpg`–`g4.jpg`). Replace them with your own or edit the `gallery` list in the config.
3. Background music is `assets/background-music.mp3` (set `music` in the config). Guests start it by tapping the ribbon.
4. RSVP replies open WhatsApp with a prefilled message. Set `rsvp.whatsapp` (country code, digits only).
5. Personal greeting: add `#name` to a guest's link, e.g. `https://your-site.vercel.app/#sharma-family` shows "Dear Sharma Family".

## Preview locally
    python3 -m http.server 8000   # then open http://localhost:8000

## Publish on Vercel (free)
1. Push this repo to GitHub.
2. Go to vercel.com → Add New → Project → import `wedding-invite`.
3. Framework preset: **Other**. Leave build command and output directory empty. Click Deploy.
4. Share the `https://<project>.vercel.app` link. Every push to the deployed branch redeploys it.
