import Tts from 'react-native-tts';

export function speakHeadline(title: string, description?: string) {
    const text = description ? `${title}. ${description}` : title;
    Tts.speak(text);
}

export function stopSpeaking() {
    Tts.stop();
}