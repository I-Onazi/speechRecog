import { Transcript, updateTranscriptUI } from '../components/transcript.js';
import { AudioProcessor } from '../lib/audioProcessor.js';
import { countWords, copyToClipboard, downloadText } from '../lib/utils.js';

export function renderUpload() {
  return `
    <div class="upload-page fade-in">
      <h2>File Transcription</h2>
      <p class="subtitle">Upload an audio file to transcribe it. Maximum 10MB.</p>

      <div id="dropZone" class="upload-zone fade-in-delay-1">
        <div class="icon">📁</div>
        <h3>Drag & Drop your audio file</h3>
        <p>or click to browse (WAV, MP3, M4A supported)</p>
        <input type="file" id="fileInput" accept="audio/*" />
      </div>

      <div id="playerContainer" style="display: none;" class="fade-in">
        <div class="audio-player-card">
          <div class="file-info">
            <span class="icon">🎵</span>
            <span id="fileName" class="name">filename.wav</span>
            <span id="fileSize" class="size">0 MB</span>
          </div>
          <audio id="audioPlayer" controls></audio>
        </div>
        
        <div style="text-align: center; margin: 1.5rem 0;">
          <div style="background: rgba(248,113,113,0.1); border: 1px solid var(--red); color: #fca5a5; padding: 1rem; border-radius: var(--radius-sm); margin-bottom: 1rem; text-align: left; font-size: 0.85rem;">
            <strong>Note:</strong> Browser-native Web Speech API cannot directly process audio files. It only listens to your microphone. To transcribe this file, the app will play it out loud. <strong>Please turn up your speakers and ensure your microphone can hear the audio.</strong>
          </div>
          <button id="transcribeBtn" class="btn btn-primary">Start Transcription via Speakers</button>
        </div>
      </div>

      ${Transcript()}

      <div class="metrics-row fade-in-delay-3" id="metricsRow" style="display: none;">
        <div class="metric-card">
          <div id="metricWords" class="value">0</div>
          <div class="label">Words Transcribed</div>
        </div>
      </div>
    </div>
  `;
}

export function setupUpload() {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');
  const playerContainer = document.getElementById('playerContainer');
  const fileName = document.getElementById('fileName');
  const fileSize = document.getElementById('fileSize');
  const audioPlayer = document.getElementById('audioPlayer');
  const transcribeBtn = document.getElementById('transcribeBtn');
  const metricsRow = document.getElementById('metricsRow');
  const metricWords = document.getElementById('metricWords');
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');

  const processor = new AudioProcessor();
  let currentFile = null;
  let currentFinal = '';

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith('audio/')) {
      alert('Please upload a valid audio file.');
      return;
    }
    currentFile = file;
    const info = await processor.loadFile(file);
    
    fileName.textContent = info.name;
    fileSize.textContent = info.size;
    audioPlayer.src = info.url;
    
    dropZone.style.display = 'none';
    playerContainer.style.display = 'block';
    updateTranscriptUI('', '');
    currentFinal = '';
    metricsRow.style.display = 'none';
  };

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    if (e.dataTransfer.files.length) {
      handleFile(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleFile(e.target.files[0]);
    }
  });

  transcribeBtn.addEventListener('click', async () => {
    if (!currentFile) return;
    
    transcribeBtn.disabled = true;
    transcribeBtn.textContent = 'Transcribing...';
    metricsRow.style.display = 'grid';
    
    try {
      const result = await processor.transcribeFile(currentFile, (progress) => {
        updateTranscriptUI(progress.final, progress.interim);
        metricWords.textContent = countWords(progress.final);
        currentFinal = progress.final;
      });
      
      updateTranscriptUI(result, '');
      metricWords.textContent = countWords(result);
      currentFinal = result;
      transcribeBtn.textContent = 'Transcription Complete';
      
    } catch (error) {
      console.error(error);
      alert('Transcription failed: ' + error.message);
      transcribeBtn.disabled = false;
      transcribeBtn.textContent = 'Retry Transcription';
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

  return () => {
    processor.cleanup();
  };
}
