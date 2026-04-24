export function Transcript() {
  return `
    <div class="transcript-box fade-in-delay-2">
      <div class="label">Transcription Output</div>
      <div id="transcriptText" class="transcript-text">
        <div class="transcript-placeholder">Transcription will appear here...</div>
      </div>
      <div class="transcript-actions">
        <button id="copyBtn" class="btn btn-secondary" disabled>Copy Text</button>
        <button id="downloadBtn" class="btn btn-secondary" disabled>Download .txt</button>
      </div>
    </div>
  `;
}

export function updateTranscriptUI(final, interim) {
  const container = document.getElementById('transcriptText');
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');

  if (!container) return;

  if (!final && !interim) {
    container.innerHTML = `<div class="transcript-placeholder">Transcription will appear here...</div>`;
    if (copyBtn) copyBtn.disabled = true;
    if (downloadBtn) downloadBtn.disabled = true;
    return;
  }

  let html = '';
  if (final) {
    html += `<span>${final}</span> `;
  }
  if (interim) {
    html += `<span class="interim">${interim}</span>`;
  }

  container.innerHTML = html || `<div class="transcript-placeholder">Listening...</div>`;
  
  if (copyBtn) copyBtn.disabled = !final;
  if (downloadBtn) downloadBtn.disabled = !final;
}
