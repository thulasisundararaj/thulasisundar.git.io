# VoiceOut

VoiceOut is a mobile-first, installable web app (PWA) for two everyday tasks: an electricity bill simulation and a doctor appointment simulation. Add it to a phone's home screen and it opens in an app-like, standalone window. Sample account data, simulated bill payment status, and appointments are saved locally on that device. It does not contact a utility, clinic, bank, or payment service.

## Run locally

This is a static app with no build step or dependencies. Serve the folder from a local web server:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. PWA installation and microphone speech recognition require HTTPS on a hosted site (localhost is allowed for development). Chrome and Edge have the broadest Web Speech API support. If recognition is unavailable or permission is denied, use the text command box; responses use browser speech synthesis when available.

## Install on a phone

- **Android:** Open the HTTPS site in Chrome and choose **Install app** or **Add to Home screen**. The app may also show an install prompt.
- **iPhone:** Open the HTTPS site in Safari, tap **Share**, then **Add to Home Screen**. iOS does not expose the same install prompt as Chrome.

The web app manifest, standalone display mode, home screen icon, and service worker cache the app shell for repeat/offline opening. Speech recognition still needs a supported browser and network access.

## Try the prototype

- Say or type “En electricity bill pay pannanum” or “I want to pay my electricity bill”. Switch between sample accounts, review the current billing period and due date, then simulate payment. The bill is marked paid on that device for the current billing cycle.
- Say or type “I need a doctor appointment”. Choose from dates and times that update with today's date, review the details, then save a simulated booking. Saved appointments remove those doctor/time slots from availability on that device.
- Choose Tamil, English, Hindi, or Telugu for speech recognition and spoken responses where the browser has matching language support.
- Leave an optional rating and feedback. It is stored only in this browser's local storage.

All account and provider details are fictional. Sample bill dates follow the current date; sample appointment dates and availability update as the calendar changes. Device-local demo state can be cleared by clearing site data in the browser.

## User accounts

Email/password sign-up and sign-in use Supabase Auth. The browser app contains the Supabase project URL and **publishable** key, which are intended for client apps. Never put a Supabase secret or service-role key in this repository. Supabase stores account credentials; sample bill and appointment data remain in the user's browser and are not synced across devices.

To manage the auth connection, use the VoiceOut project in the Supabase dashboard. The Site URL and allowed redirect URL should both be `https://thulasisundararaj.github.io/thulasisundar.git.io/voiceout/`. Email confirmation should be enabled for the confirmation-link flow. Supabase's built-in email sender is limited to project team addresses and a low sending rate; for public sign-ups, configure a custom SMTP provider under Authentication settings. See [Supabase custom SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp).

## Publish

The contents can be deployed as a static site to any HTTPS static host (for example GitHub Pages, Netlify, or Vercel). Publish the folder containing `index.html`, `manifest.webmanifest`, `sw.js`, and `icon.svg`; no secrets or server are required. HTTPS is needed for installation and microphone access on a public URL. This environment did not have a hosting CLI or authenticated hosting connection available, so no live URL has been created here.
