import { franc } from "franc-min";

// Map ISO 639-3 → locale strings usable by TTS
const langMap: Record<string, string> = {
    deu: "de-DE",
    eng: "en-US",
    fra: "fr-FR",
    spa: "es-ES",
};

export function detectLanguage(text: string): string {
    if (!text || text.trim().length < 10) return "en-US"; // fallback
    const iso3 = franc(text, { minLength: 10 });
    return langMap[iso3] || "en-US";
}
