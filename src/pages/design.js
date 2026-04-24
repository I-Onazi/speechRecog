export function renderDesign() {
  return `
    <div class="design-page fade-in">
      <h2>System Architecture & Design</h2>
      <p class="subtitle">Comprehensive overview of the Speech Recognition Pipeline.</p>

      <div class="doc-section fade-in-delay-1">
        <h3><span class="icon">🔍</span> 1. Speech Recognition Pipeline</h3>
        <p>The journey from raw audio waveform to text involves a multi-stage pipeline, typically consisting of preprocessing, feature extraction, and modeling.</p>
        
        <div class="pipeline-flow">
          <div class="pipeline-step">Raw Audio</div>
          <div class="pipeline-arrow">➔</div>
          <div class="pipeline-step">Preprocessing<br><small>(Noise reduction)</small></div>
          <div class="pipeline-arrow">➔</div>
          <div class="pipeline-step">Feature Extraction<br><small>(MFCC)</small></div>
          <div class="pipeline-arrow">➔</div>
          <div class="pipeline-step">Acoustic Model</div>
          <div class="pipeline-arrow">➔</div>
          <div class="pipeline-step">Language Model</div>
          <div class="pipeline-arrow">➔</div>
          <div class="pipeline-step">Final Text</div>
        </div>

        <h4>Audio Preprocessing</h4>
        <p>The raw audio signal is first cleaned. This involves sampling (typically 16kHz for speech), noise reduction to remove background hum, normalization to standardize volume, and Voice Activity Detection (VAD) to ignore silence.</p>

        <h4>Feature Extraction (MFCC)</h4>
        <p>Raw audio is too dense. We extract <strong>Mel-Frequency Cepstral Coefficients (MFCCs)</strong>, which represent the power spectrum of a sound based on human auditory perception (the Mel scale). This step isolates the phonetic characteristics of speech.</p>
        
        <h4>Acoustic and Language Modeling</h4>
        <ul>
          <li><strong>Acoustic Model (AM):</strong> Maps the extracted audio features to specific phonemes (the building blocks of sound).</li>
          <li><strong>Lexicon:</strong> A dictionary mapping phonemes to words.</li>
          <li><strong>Language Model (LM):</strong> Provides context by predicting the probability of word sequences, resolving homophones (e.g., distinguishing "their" from "there").</li>
        </ul>
      </div>

      <div class="doc-section fade-in-delay-2">
        <h3><span class="icon">⚖️</span> 2. Traditional vs. Deep Learning Approaches</h3>
        <p>Modern Automatic Speech Recognition (ASR) has shifted dramatically from modular statistical pipelines to unified neural networks.</p>

        <table class="comparison-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Traditional (GMM-HMM)</th>
              <th>Deep Learning (E2E)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Architecture</strong></td>
              <td>Modular pipeline (separate AM, LM, and Lexicon)</td>
              <td>Single neural network (Encoder-Decoder)</td>
            </tr>
            <tr>
              <td><strong>Features</strong></td>
              <td>Hand-crafted engineering (MFCC, Filter banks)</td>
              <td>Often learns representations directly from raw audio or spectrograms</td>
            </tr>
            <tr>
              <td><strong>Training</strong></td>
              <td>Requires frame-level alignment and expert tuning</td>
              <td>Trained end-to-end directly from (audio, text) pairs</td>
            </tr>
            <tr>
              <td><strong>Models Used</strong></td>
              <td>Gaussian Mixture Models, Hidden Markov Models</td>
              <td>Transformers, Conformers, RNN-Transducers, CTC</td>
            </tr>
            <tr>
              <td><strong>State of the Art</strong></td>
              <td>Superseded; used mainly in low-resource environments</td>
              <td>Industry standard (e.g., Whisper, Wav2Vec 2.0)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="doc-section fade-in-delay-3">
        <h3><span class="icon">🌐</span> 3. Web Speech API Implementation</h3>
        <p>This application utilizes the browser-native <code>SpeechRecognition</code> API. This approach offers several distinct advantages for web applications:</p>
        <ul>
          <li><strong>Zero Latency Routing:</strong> Audio does not need to be packaged and sent to a custom backend server.</li>
          <li><strong>Native Optimization:</strong> Browsers like Chrome use optimized cloud backends (Google ASR) under the hood, providing high accuracy without client-side ML model payload downloads.</li>
          <li><strong>Real-time Streaming:</strong> The API inherently supports <code>interimResults</code>, allowing for the immediate display of partial transcripts before a sentence is completed.</li>
        </ul>
      </div>
    </div>
  `;
}

export function setupDesign() {
  // No specific setup required for static content
  return () => {};
}
