import { View, Text, FlatList, ActivityIndicator } from 'react-native'
import React from 'react'
import Tts from 'react-native-tts';
import { useNewsFeed } from '../../features/news/hooks/useNewsFeed';
import { useColorScheme } from 'nativewind';

export default function HomeScreen() {

    const { colorScheme } = useColorScheme();

    const { data, error, isLoading } = useNewsFeed("Apple");
    if (isLoading) return <ActivityIndicator />;
    if (error) return <Text>Error loading news: {error.message}</Text>;

    console.log("data", data);


    return (
        <View className="flex-1 justify-center items-center bg-primary">
            <FlatList
                data={data?.articles}
                keyExtractor={(item, i) => i.toString()}
                renderItem={({ item }) => (
                    <View style={{ padding: 12 }}>
                        <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
                        <Text>{item.description}</Text>
                    </View>
                )}
            />
        </View>
    )
}