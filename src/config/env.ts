import Config from 'react-native-config';
function get(name: string, fallback?: string) {
    const v = (Config as any)[name];
    if (!v && fallback === undefined) throw new Error(`Missing env ${name}`);
    return (v ?? fallback) as string;
}

export const ENV = {
    NEWS_API_BASE_URL: get('NEWS_API_BASE_URL', 'https://newsapi.org/v2'),
    NEWS_API_KEY: get('NEWS_API_KEY', '7de36f037c6f476e8d5ea19526f798dc'),
    APP_ENV: get('APP_ENV', 'dev'),
};
