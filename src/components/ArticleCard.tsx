import React, { useCallback } from 'react';
import { View, Image, Text, Touchable, TouchableOpacity } from 'react-native';
import { speakArticle, initTts } from '../core/services/tts.service';
import { useNavigation } from '@react-navigation/native';
import Tts from 'react-native-tts';

type Props = {
    article: {
        title: string;
        description?: string | null;
        urlToImage?: string | null;
    };
};

export default function ArticleCard({ article }: Props) {
    console.log('article', article);

    const nav = useNavigation();

    const onPress = useCallback(async () => {

        // await initTts({ lang: 'de-DE' }); // or 'en-US' based on your UI setting
        await initTts({ lang: 'de-DE' }); // or 'en-US' based on your UI setting
        // Speak only when user taps the article:
        await speakArticle({ title: article.title, description: article.description });

        // (optional) then navigate to detail
        // nav.navigate('ArticleDetails', { article });
    }, [article, nav]);

    return (
        <TouchableOpacity onPress={() => onPress()}>
            <View style={{ flexDirection: 'row', padding: 12 }}>
                {article.urlToImage ? (
                    <Image source={{ uri: article.urlToImage }} style={{ width: 72, height: 72, borderRadius: 8, marginRight: 12 }} />
                ) : null}
                <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: '700', marginBottom: 4 }}>{article.title}</Text>
                    {article.description ? (
                        <Text numberOfLines={2} style={{ opacity: 0.8 }}>{article.description}</Text>
                    ) : null}
                </View>
            </View>
        </TouchableOpacity>
    );
}
