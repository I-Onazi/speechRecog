import speech_recognition as sr
import os

class SpeechRecognizer:
    def __init__(self, engine="google"):
        self.engine = engine
        self.recognizer = sr.Recognizer()

    def transcribe_file(self, file_path):
        if not os.path.exists(file_path):
            print(f"Error: File '{file_path}' not found.")
            return None

        with sr.AudioFile(file_path) as source:
            print("Reading audio file...")
            audio_data = self.recognizer.record(source)
            return self._recognize(audio_data)

    def transcribe_microphone(self):
        try:
            with sr.Microphone() as source:
                print("Adjusting for ambient noise... please wait.")
                self.recognizer.adjust_for_ambient_noise(source, duration=1)
                print("Speak now!")
                audio_data = self.recognizer.listen(source)
                return self._recognize(audio_data)
        except OSError as e:
            print(f"Microphone error: {e}")
            print("Make sure you have PyAudio installed and a microphone connected.")
            return None

    def _recognize(self, audio_data):
        try:
            print(f"Recognizing using {self.engine}...")
            if self.engine == "google":
                text = self.recognizer.recognize_google(audio_data)
            elif self.engine == "vosk":
                # Vosk requires a model, this is a placeholder implementation
                # of the SpeechRecognition library's Vosk integration
                text = self.recognizer.recognize_vosk(audio_data)
            else:
                return "Unsupported engine."
            
            return text
        except sr.UnknownValueError:
            print("Could not understand the audio.")
            return None
        except sr.RequestError as e:
            print(f"Could not request results; {e}")
            return None

if __name__ == "__main__":
    print("--- Python Speech Recognition CLI ---")
    print("1. Transcribe Microphone")
    print("2. Transcribe File")
    choice = input("Enter choice (1/2): ")

    recognizer = SpeechRecognizer(engine="google")

    if choice == '1':
        result = recognizer.transcribe_microphone()
        if result:
            print(f"\nTranscription: {result}")
    elif choice == '2':
        filepath = input("Enter path to WAV file: ")
        result = recognizer.transcribe_file(filepath)
        if result:
            print(f"\nTranscription: {result}")
    else:
        print("Invalid choice.")
