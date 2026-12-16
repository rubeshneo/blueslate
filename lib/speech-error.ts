// Maps SpeechRecognition error codes to a message the visitor can act on.
export function speechErrorMessage(code?: string): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Microphone is blocked. Click the lock icon in the address bar, set Microphone to Allow, then reload. Or type below.'
    case 'audio-capture':
      return 'No microphone found. Plug one in or type below.'
    case 'no-speech':
      return "Didn't catch that. Tap the mic and speak, or type below."
    case 'network':
      return 'Voice service unreachable. Check your connection or type below.'
    default:
      return 'Could not hear you. Try again or type below.'
  }
}
