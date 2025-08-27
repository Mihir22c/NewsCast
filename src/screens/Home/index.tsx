import { View, Text, FlatList, ActivityIndicator, TouchableWithoutFeedback, TouchableOpacity } from 'react-native'
import React from 'react'
import Tts from 'react-native-tts';
import { useEverything } from '../../features/news/hooks/useEverything';
import { useColorScheme } from 'nativewind';
import { speakHeadline } from '../../features/news/hooks/speakHeadline';
import ArticleCard from '../../components/ArticleCard';

export default function HomeScreen() {

    const { colorScheme } = useColorScheme();

    const { data, error, isLoading } = useEverything({
        q: "Apple",
        sortBy: "publishedAt",
        language: "de",
        pageSize: 20,
    });
    if (isLoading) return <ActivityIndicator />;
    if (error) return <Text>Error loading news: {error.message}</Text>;

    console.log("data", data);


    return (
        <View className="flex-1 bg-primary">
            <FlatList
                data={data?.articles}
                keyExtractor={(item, i) => i.toString()}
                renderItem={({ item }) => (
                    <ArticleCard article={item} />
                )}
            />
        </View>
    )
}