export function renderHome() {
  return `
    <section class="hero">
      <div class="hero-badge">
        <span class="dot"></span> Web Speech API Powered
      </div>
      <h1>Intelligent <span class="gradient-text">Speech Recognition</span></h1>
      <p>Instantly convert spoken words into text using modern browser-native deep learning APIs. Experience real-time transcription with zero server latency.</p>
      <div class="hero-actions">
        <a href="/live" class="btn btn-primary" data-link>Start Live Dictation</a>
        <a href="/upload" class="btn btn-secondary" data-link>Upload Audio File</a>
      </div>
    </section>

    <section class="features-grid fade-in-delay-2">
      <div class="card">
        <div class="card-icon">⚡</div>
        <h3>Real-Time Processing</h3>
        <p>Transcribe speech as you speak with sub-second latency using the browser's native Web Speech API.</p>
      </div>
      <div class="card">
        <div class="card-icon">🔒</div>
        <h3>Privacy First</h3>
        <p>Your audio is processed securely. No persistent server storage or third-party tracking.</p>
      </div>
      <div class="card">
        <div class="card-icon">📊</div>
        <h3>Advanced Pipeline</h3>
        <p>Learn about the acoustic and language models powering modern speech recognition in our design docs.</p>
      </div>
    </section>
  `;
}
