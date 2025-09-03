import Tts from 'react-native-tts';

let initialized = false;


async function setVoiceForLang(lang: string, name: string) {
    const voices = await Tts.voices();
    console.log("Available voices:", voices);

    const match = voices.find(v => v.language === lang && !v.notInstalled);
    if (match) {
        await Tts.setDefaultLanguage(match.language);
        await Tts.setDefaultVoice(match.id);
    } else {
        console.warn(`No installed voice for ${lang}, falling back.`);
        await Tts.setDefaultLanguage(lang);
    }
}

export async function initTts(opts?: { rate?: number; pitch?: number; lang?: string }) {
    if (initialized) return;
    initialized = true;

    // voice
    await setVoiceForLang('de-DE', "Anna (Enhanced)");

    // defaults
    // await Tts.setDefaultRate(opts?.rate ?? 1.0);
    // await Tts.setDefaultPitch(opts?.pitch ?? 1.0);
    if (opts?.lang) await Tts.setDefaultLanguage(opts.lang);

    // optional: ensure nothing overlaps
    Tts.addEventListener('tts-start', () => { });
    Tts.addEventListener('tts-finish', () => { });
    Tts.addEventListener('tts-cancel', () => { });
}

export async function speakArticle(params: { title: string; description?: string | null }, lang: string) {
    const text = (params.description?.trim()?.length ? params.description : params.title).trim();
    if (!text) return;

    // stop any ongoing speech, then speak
    // await Tts.stop();

    try {
        await Tts.setDefaultLanguage(lang);
    } catch (error) {
        await Tts.setDefaultLanguage("en-US"); // fallback
    }

    await Tts.speak(text);
}

export async function stopTts() {
    await Tts.stop();
}
