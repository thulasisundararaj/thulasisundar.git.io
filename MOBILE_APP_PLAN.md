# VoiceOut mobile app

## Current foundation

VoiceOut's existing `voiceout/` app is a static, installable web app with a manifest and service worker. This repository now has a Capacitor 8 workspace configured to package that existing app for Android and iOS without replacing the GitHub Pages prototype.

## Create the native projects

Requirements: Node.js 22+, Android Studio + Android SDK for Android; macOS + Xcode 26+ for iOS. See the [Capacitor environment setup](https://capacitorjs.com/docs/getting-started/environment-setup).

```bash
npm install
npx cap add android
npx cap add ios
npx cap sync
npx cap open android
# or
npx cap open ios
```

The native `android/` and `ios/` projects are generated locally by Capacitor and should be committed after creation. Android can be tested on a physical phone or emulator. iOS requires Xcode and an iOS simulator/device.

## Important product gaps before public release

1. **Authentication:** the current prototype's account flow is email/password via an optional Supabase Auth configuration. It is not phone-number OTP sign-in. Configure a real Supabase project, enable and verify an OTP provider, use server-side rate limits/abuse protection, and never store passwords or privileged keys in the app bundle. Do not present a local demo session as a real account.
2. **Indian-language understanding:** the current language dropdown selects browser speech locales, but it does not translate English replies or guarantee recognition support for every locale. The intent matcher and many task dialogs are still English-centric. A production implementation needs a server-side speech pipeline (ASR → language/intent understanding → task action → localized response → TTS), with language-specific evaluation including colloquial Tamil and code-mixed speech.
3. **Native microphone and speech:** browser `SpeechRecognition` support inside Android WebView/iOS WKWebView is not a reliable cross-platform foundation. Implement and test a native speech plugin or connect to a secure backend speech service. Request microphone permission only when the user starts voice input; explain why it is needed and provide a language-appropriate fallback.
4. **Backend and privacy:** keep speech-service credentials on a server, not in public JavaScript or the mobile binary. Add consent, retention/deletion controls, privacy policy, secure transport, and clear confirmation before payments/bookings. Current bill and appointment flows are demos; they do not connect to real providers.
5. **Store readiness:** create signed Android App Bundles and iOS archives, test on real devices, provide privacy/data-safety disclosures, app screenshots/listing, support contact and reviewer access, then submit for store review. Publication is not complete merely because Capacitor is configured.

## Release order

- Milestone 1: Capacitor shell opens the existing VoiceOut experience on Android and iOS.
- Milestone 2: reliable native microphone + multilingual ASR/TTS; validate Tamil colloquial speech first, then run a test matrix for all 22 scheduled languages.
- Milestone 3: real OTP authentication, backend user profiles, localized interface and task responses.
- Milestone 4: connect and security-review real everyday services; keep simulated actions clearly labelled until integrations are live.
- Milestone 5: accessibility, privacy/security review, device testing, signed builds, store submission.

## Current limitation

This commit adds the Capacitor project configuration only. Native platform folders, signing keys, backend credentials, OTP delivery, multilingual speech services and store submissions still require setup and testing; none are claimed as completed.
