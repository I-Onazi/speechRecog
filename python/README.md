# Python Speech Recognition Prototype

This is the standalone Python prototype developed as part of Phase 2 (Alternative) for the Speech Recognition System. 
Because Vercel serverless functions do not support long-running processes or PyAudio/Microphone access, the primary application was built as a Web App using the Web Speech API. 

This folder contains the original Python code for local and offline use.

## Setup

1. Create a virtual environment: `python -m venv venv`
2. Activate it: `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
3. Install requirements: `pip install -r requirements.txt`
   *Note: If PyAudio fails to install on Windows, use `pip install pipwin` then `pipwin install pyaudio`.*

## Running

```bash
python speech_recognizer.py
```

The script will prompt you to either transcribe from your microphone or provide a path to a WAV audio file.
