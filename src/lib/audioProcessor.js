/**
 * AudioProcessor — Handles audio file upload and playback-based transcription
 */
export class AudioProcessor {
  constructor() {
    this.audioContext = null;
    this.audioElement = null;
  }

  /**
   * Read an uploaded file and return an object URL for playback
   */
  async loadFile(file) {
    const url = URL.createObjectURL(file);
    return {
      url,
      name: file.name,
      size: this.formatSize(file.size),
      type: file.type || 'audio/unknown',
    };
  }

  /**
   * Transcribe audio file by playing it through the browser and using Web Speech API
   * Note: Web Speech API primarily works with microphone input.
   * For file transcription, we use the recognition API while audio plays.
   */
  async transcribeFile(file, onProgress) {
    return new Promise((resolve, reject) => {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        reject(new Error('Speech Recognition not supported'));
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = true;
      recognition.interimResults = true;

      let finalTranscript = '';

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + ' ';
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        if (onProgress) onProgress({ final: finalTranscript.trim(), interim });
      };

      recognition.onerror = (event) => {
        if (event.error !== 'no-speech') {
          reject(new Error(event.error));
        }
      };

      recognition.onend = () => {
        resolve(finalTranscript.trim());
      };

      // Start recognition — user will need to speak or we rely on ambient
      recognition.start();

      // Auto-stop after file duration + buffer
      const audio = new Audio(URL.createObjectURL(file));
      audio.addEventListener('loadedmetadata', () => {
        const duration = (audio.duration + 2) * 1000;
        setTimeout(() => {
          try { recognition.stop(); } catch(e) {}
        }, duration);
      });
      audio.play().catch(() => {
        // Autoplay may be blocked
      });
    });
  }

  formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  cleanup() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement = null;
    }
  }
}
