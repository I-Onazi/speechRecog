# Speech Recognition System — Architecture & Design

## 1. Speech Recognition Pipeline
The journey from raw audio waveform to text involves a multi-stage pipeline:

1. **Audio Preprocessing**: The raw audio signal is cleaned. This involves sampling (typically 16kHz for speech), noise reduction to remove background hum, normalization to standardize volume, and Voice Activity Detection (VAD) to ignore silence.
2. **Feature Extraction**: Raw audio is too dense. We extract **Mel-Frequency Cepstral Coefficients (MFCCs)**, which represent the power spectrum of a sound based on human auditory perception (the Mel scale). This step isolates the phonetic characteristics of speech.
3. **Acoustic Model (AM)**: Maps the extracted audio features to specific phonemes (the building blocks of sound).
4. **Lexicon**: A dictionary mapping phonemes to words.
5. **Language Model (LM)**: Provides context by predicting the probability of word sequences, resolving homophones (e.g., distinguishing "their" from "there").
6. **Decoder**: Combines AM and LM probabilities to output the final transcription using algorithms like beam search.

---

## 2. Traditional vs. Deep Learning Approaches
Modern Automatic Speech Recognition (ASR) has shifted dramatically from modular statistical pipelines to unified neural networks.

| Aspect | Traditional (GMM-HMM) | Deep Learning (E2E) |
|---|---|---|
| **Architecture** | Modular pipeline (separate AM, LM, Lexicon) | Single neural network (Encoder-Decoder) |
| **Features** | Hand-crafted engineering (MFCC) | Often learns representations from raw audio |
| **Training** | Requires frame-level alignment | Trained end-to-end directly from (audio, text) |
| **Models Used** | Gaussian Mixture Models, Hidden Markov Models | Transformers, Conformers, RNN-Transducers, CTC |
| **State of the Art**| Superseded; used in low-resource environments | Industry standard (e.g., Whisper, Wav2Vec 2.0) |

---

## 3. Web Speech API Implementation
This application utilizes the browser-native `SpeechRecognition` API. This approach offers distinct advantages for web applications:
- **Zero Latency Routing**: Audio does not need to be sent to a custom backend server.
- **Native Optimization**: Browsers use optimized cloud backends (Google ASR) under the hood, providing high accuracy without client-side ML model payload downloads.
- **Real-time Streaming**: Inherently supports `interimResults`, allowing for the immediate display of partial transcripts before a sentence is completed.
