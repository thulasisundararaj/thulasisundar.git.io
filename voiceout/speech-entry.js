import { Capacitor } from "@capacitor/core";
import { SpeechRecognition } from "@capacitor-community/speech-recognition";

window.VoiceOutNativeSpeech = {
  isNative: () => Capacitor.isNativePlatform(),
  plugin: SpeechRecognition,
};
