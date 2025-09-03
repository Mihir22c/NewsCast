import React from 'react';
import { View, Text, Image, Pressable, Dimensions, Linking } from 'react-native';
import { speakArticle } from '../core/services/tts.service';
import { useArticleLanguage } from '../features/news/hooks/useArticleLanguage';

const { height, width } = Dimensions.get('window');

type Props = {
    article: {
        title: string;
        description?: string | null;
        urlToImage?: string | null;
        url?: string;
        source?: { name?: string };
        publishedAt?: string;
    };
    onBookmark?: () => void;
    onShare?: () => void;
};


export default function InShortsCard({ article, onBookmark, onShare }: Props) {
    const summary = (article.description ?? article.title).trim();
    const lang = useArticleLanguage(article);

    return (
        <View style={{ height, width, backgroundColor: '#111827' }}>
            {article.urlToImage ? (
                <Image source={{ uri: article.urlToImage }} style={{ width, height: height * 0.42 }} />
            ) : <View style={{ width, height: height * 0.42, backgroundColor: '#0D9488' }} />}

            <View style={{ flex: 1, padding: 16, justifyContent: 'space-between' }}>
                <View>
                    <Text style={{ color: 'white', fontSize: 20, fontWeight: '800', marginBottom: 8 }}>
                        {article.title}
                    </Text>
                    {!!summary && (
                        <Text style={{ color: '#D1D5DB', fontSize: 15, lineHeight: 22 }} numberOfLines={6}>
                            {summary}
                        </Text>
                    )}
                </View>

                <View>
                    <View style={{ flexDirection: 'row', gap: 12, marginBottom: 10 }}>
                        <Pressable
                            onPress={() => speakArticle({ title: article.title, description: article.description }, lang)}
                            style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: '#0D9488' }}>
                            <Text style={{ color: 'white', fontWeight: '700' }}>🔊 Read</Text>
                        </Pressable>
                        <Pressable onPress={onBookmark} style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: '#1F2937' }}>
                            <Text style={{ color: 'white' }}>⭐ Save</Text>
                        </Pressable>
                        <Pressable onPress={onShare} style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: '#1F2937' }}>
                            <Text style={{ color: 'white' }}>↗️ Share</Text>
                        </Pressable>
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', opacity: 0.7 }}>
                        <Text style={{ color: '#9CA3AF' }}>
                            {article?.source?.name ?? '—'}
                        </Text>
                        <Pressable onPress={() => article.url && Linking.openURL(article.url)}>
                            <Text style={{ color: '#93C5FD' }}>Read full</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </View>
    );
}