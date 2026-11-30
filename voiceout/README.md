# VoiceOut

VoiceOut is a mobile-first, installable web app (PWA) for voice-led everyday tasks. It includes a sample electricity bill and doctor appointment workflow, provider handoffs for Chennai Metro, bus/train/movie tickets, and a user-confirmed UPI payment handoff. Add it to a phone's home screen for an app-like standalone window.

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

## Everyday travel and payments

- **Chennai Metro:** Opens Chennai Metro Rail's official app information or its Tamil/English WhatsApp ticketing channel.
- **Bus tickets:** Opens redBus route search.
- **Train tickets:** Opens IRCTC train search.
- **Movie tickets:** Opens BookMyShow so the user can select a city and show.
- **UPI:** Enter a recipient name, UPI ID, amount, and optional note. VoiceOut shows a final review and then opens a `upi://pay` link in an installed UPI app. The payer must verify the recipient's bank-displayed name and amount and enter their PIN inside that UPI app. VoiceOut never asks for a UPI PIN or OTP and does not store the recipient or payment details. VoiceOut cannot verify that a payment completed.

Provider handoffs open external services. VoiceOut does not receive ticket confirmations or payment status, so confirm bookings and payments with the provider or UPI app. Direct in-app booking and verified payment history require provider or payment-processor integrations and credentials. The Chennai Metro option is the initial city choice; update `bookingProviders.metro` in `index.html` to use another city's official ticketing provider.

Sample utility and doctor details are fictional. Sample bill dates follow the current date; sample appointment dates and availability update as the calendar changes. Device-local demo state can be cleared by clearing site data in the browser.

## User accounts

Email/password sign-up and sign-in use Supabase Auth. The browser app contains the Supabase project URL and **publishable** key, which are intended for client apps. Never put a Supabase secret or service-role key in this repository. Supabase stores account credentials; sample bill and appointment data remain in the user's browser and are not synced across devices.

To manage the auth connection, use the VoiceOut project in the Supabase dashboard. The Site URL and allowed redirect URL should both be `https://thulasisundararaj.github.io/thulasisundar.git.io/voiceout/`. Email confirmation should be enabled for the confirmation-link flow. Supabase's built-in email sender is limited to project team addresses and a low sending rate; for public sign-ups, configure a custom SMTP provider under Authentication settings. See [Supabase custom SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp).

## Publish

The contents can be deployed as a static site to any HTTPS static host (for example GitHub Pages, Netlify, or Vercel). Publish the folder containing `index.html`, `manifest.webmanifest`, `sw.js`, and `icon.svg`; no secrets or server are required for provider handoffs. HTTPS is needed for installation and microphone access on a public URL.

## Native Android voice input

The Capacitor Android app uses the native `@capacitor-community/speech-recognition` plugin; the browser version continues to use Web Speech when available. The native adapter is bundled from `speech-entry.js` into `native-speech.js` before syncing the web assets.

From the repository root:

```sh
npm install
npm run build:speech
npx cap sync android
npx cap open android
```

Run the app on a physical Android device, tap the microphone, grant microphone permission, and try the selected language. The native speech service depends on Android's installed speech-recognition service and supported locale. If voice input is unavailable, the text command field remains available. This native path has been added to the source but must be built and device-tested locally before claiming it works.
