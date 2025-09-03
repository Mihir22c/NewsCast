// src/features/news/screens/InshortsFeedScreen.tsx
import React, { useCallback, useRef } from 'react';
import { FlatList, ViewToken, Dimensions, Share } from 'react-native';
import InShortsCard from '../../components/InShortsCard';
import { useEverything } from '../../features/news/hooks/useEverything';
import { addBookmark } from '../../core/store/slices/bookmarksSlice';
import { useAppDispatch } from '../../core/store';

const { height } = Dimensions.get('window');

export default function InShortsFeedScreen() {
    const dispatch = useAppDispatch();
    const { data } = useEverything({ q: 'technology', pageSize: 20, language: 'de', sortBy: 'publishedAt' });

    const onShare = useCallback(async (title?: string, url?: string) => {
        if (!title && !url) return;
        await Share.share({ message: `${title ?? ''} ${url ?? ''}`.trim() });
    }, []);

    const viewabilityConfig = { itemVisiblePercentThreshold: 90 };
    const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
        // Optionally: prefetch next page, analytics, etc.
    }).current;

    return (
        <FlatList
            data={data?.articles ?? []}
            keyExtractor={(item, i) => (item.url ?? String(i))}
            renderItem={({ item }) => (
                <InShortsCard
                    article={item}
                    onBookmark={() =>
                        dispatch(addBookmark({ id: item.url ?? String(Math.random()), title: item.title, url: item.url!, image: item.urlToImage, description: item.description, publishedAt: item.publishedAt }))
                    }
                    onShare={() => onShare(item.title, item.url)}
                />
            )}
            pagingEnabled
            snapToInterval={height}
            decelerationRate="fast"
            showsVerticalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={viewabilityConfig}
            getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
        />
    );
}
