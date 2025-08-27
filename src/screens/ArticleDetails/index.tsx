import React, { useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { stopTts } from '../../core/services/tts.service';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function ArticleDetailsScreen() {
    const route = useRoute<any>();
    const { article } = route.params || {};
    const nav = useNavigation();

    useEffect(() => {
        const unsubscribe = nav.addListener('beforeRemove', () => { stopTts(); });
        return () => { unsubscribe(); stopTts(); };
    }, [nav]);

    return (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 8 }}>{article.title}</Text>
            {article.description ? <Text style={{ lineHeight: 20 }}>{article.description}</Text> : null}
        </ScrollView>
    );
}
