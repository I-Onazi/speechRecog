import { WaveformVisualizer } from '../components/waveform.js';
import { Transcript, updateTranscriptUI } from '../components/transcript.js';
import { SpeechEngine } from '../lib/speechEngine.js';
import { formatTime, countWords, copyToClipboard, downloadText } from '../lib/utils.js';

export function renderLive() {
  return `
    <div class="live-page fade-in">
      <h2>Live Transcription</h2>
      <p class="subtitle">Speak into your microphone to transcribe in real-time.</p>

      <div class="waveform-container fade-in-delay-1">
        <canvas id="waveformCanvas"></canvas>
      </div>

      <div class="controls-bar fade-in-delay-1">
        <button id="recordBtn" class="btn-record" aria-label="Start Recording">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
            <line x1="12" y1="19" x2="12" y2="22"></line>
          </svg>
        </button>
        <div class="status-indicator">
          <div id="statusDot" class="status-dot"></div>
          <span id="statusText">Ready to record</span>
        </div>
      </div>

      ${Transcript()}

      <div class="metrics-row fade-in-delay-3">
        <div class="metric-card">
          <div id="metricWords" class="value">0</div>
          <div class="label">Words Transcribed</div>
        </div>
        <div class="metric-card">
          <div id="metricTime" class="value">00:00</div>
          <div class="label">Duration</div>
        </div>
      </div>
    </div>
  `;
}

export function setupLive() {
  const canvas = document.getElementById('waveformCanvas');
  const recordBtn = document.getElementById('recordBtn');
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const metricWords = document.getElementById('metricWords');
  const metricTime = document.getElementById('metricTime');
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');

  if (!SpeechEngine.isSupported()) {
    document.querySelector('.live-page').innerHTML = `
      <div class="card" style="text-align: center; border-color: var(--red);">
        <h3 style="color: var(--red);">Browser Not Supported</h3>
        <p>Your browser does not support the Web Speech API. Please use Google Chrome, Microsoft Edge, or Safari.</p>
      </div>
    `;
    return;
  }

  const engine = new SpeechEngine();
  let visualizer = new WaveformVisualizer(canvas);
  let stream = null;
  let timerId = null;
  let seconds = 0;
  let currentFinal = '';

  engine.onStart(() => {
    recordBtn.classList.add('recording');
    statusDot.classList.add('recording');
    statusText.textContent = 'Listening...';
    
    // Start timer
    clearInterval(timerId);
    seconds = 0;
    metricTime.textContent = '00:00';
    timerId = setInterval(() => {
      seconds++;
      metricTime.textContent = formatTime(seconds);
    }, 1000);

    // Request Mic for waveform
    if (!stream) {
      navigator.mediaDevices.getUserMedia({ audio: true, video: false })
        .then(s => {
          stream = s;
          visualizer.connectMicrophone(stream);
        })
        .catch(e => {
          console.error("Mic access denied for waveform:", e);
        });
    } else {
      visualizer.connectMicrophone(stream);
    }
  });

  engine.onResult((result) => {
    currentFinal = result.final;
    updateTranscriptUI(result.final, result.interim);
    metricWords.textContent = countWords(result.final);
  });

  engine.onEnd(() => {
    recordBtn.classList.remove('recording');
    statusDot.classList.remove('recording');
    statusText.textContent = 'Ready to record';
    clearInterval(timerId);
    visualizer.stop();
  });

  engine.onError((error) => {
    statusText.textContent = `Error: ${error}`;
    recordBtn.classList.remove('recording');
    statusDot.classList.remove('recording');
    clearInterval(timerId);
    visualizer.stop();
  });

  recordBtn.addEventListener('click', () => {
    if (engine.isListening) {
      engine.stop();
    } else {
      engine.start();
    }
  });

  copyBtn?.addEventListener('click', () => {
    if (currentFinal) {
      copyToClipboard(currentFinal).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => copyBtn.textContent = originalText, 2000);
      });
    }
  });

  downloadBtn?.addEventListener('click', () => {
    if (currentFinal) {
      downloadText(currentFinal, 'transcription.txt');
    }
  });

  // Cleanup on route change
  return () => {
    engine.stop();
    visualizer.destroy();
    if (stream) {
      stream.getTracks().forEach(t => t.stop());
    }
    clearInterval(timerId);
  };
}
