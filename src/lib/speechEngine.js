/**
 * SpeechEngine — Web Speech API wrapper
 * Provides a clean interface for browser-native speech recognition
 */
export class SpeechEngine {
  constructor(options = {}) {
    this.lang = options.lang || 'en-US';
    this.continuous = options.continuous !== false;
    this.interimResults = options.interimResults !== false;
    this.recognition = null;
    this.isListening = false;
    this._onResult = null;
    this._onError = null;
    this._onEnd = null;
    this._onStart = null;
    this._finalTranscript = '';
  }

  static isSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  init() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      throw new Error('Speech Recognition is not supported in this browser.');
    }
    this.recognition = new SpeechRecognition();
    this.recognition.lang = this.lang;
    this.recognition.continuous = this.continuous;
    this.recognition.interimResults = this.interimResults;
    this.recognition.maxAlternatives = 1;

    this.recognition.onresult = (event) => {
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        const confidence = event.results[i][0].confidence;
        if (event.results[i].isFinal) {
          this._finalTranscript += transcript + ' ';
          if (this._onResult) {
            this._onResult({
              final: this._finalTranscript.trim(),
              interim: '',
              confidence: confidence,
              isFinal: true,
            });
          }
        } else {
          interimTranscript += transcript;
        }
      }
      if (interimTranscript && this._onResult) {
        this._onResult({
          final: this._finalTranscript.trim(),
          interim: interimTranscript,
          confidence: 0,
          isFinal: false,
        });
      }
    };

    this.recognition.onerror = (event) => {
      if (this._onError) this._onError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (this._onEnd) this._onEnd(this._finalTranscript.trim());
    };

    this.recognition.onstart = () => {
      this.isListening = true;
      if (this._onStart) this._onStart();
    };
  }

  start() {
    if (!this.recognition) this.init();
    this._finalTranscript = '';
    try {
      this.recognition.start();
    } catch (e) {
      // Already started
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }

  onResult(callback) { this._onResult = callback; return this; }
  onError(callback) { this._onError = callback; return this; }
  onEnd(callback) { this._onEnd = callback; return this; }
  onStart(callback) { this._onStart = callback; return this; }

  reset() {
    this._finalTranscript = '';
  }

  setLanguage(lang) {
    this.lang = lang;
    if (this.recognition) this.recognition.lang = lang;
  }
}
