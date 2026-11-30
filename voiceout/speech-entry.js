import { Capacitor } from "@capacitor/core";
import { SpeechRecognition } from "@capacitor-community/speech-recognition";

// Expose the native plugin to the existing static VoiceOut page.
// The entry is bundled by esbuild; the web page keeps browser speech as fallback.
window.VoiceOutNativeSpeech = {
  isNative: () => Capacitor.isNativePlatform(),
  plugin: SpeechRecognition,
};
