import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '..';

export type Bookmark = {
    id: string;           // derive from url or hash
    title: string;
    url: string;
    image?: string | null;
    description?: string | null;
    publishedAt?: string | null;
};

type BookmarksState = {
    items: Record<string, Bookmark>; // normalized by id
    order: string[];                 // keeps order
};

const initialState: BookmarksState = {
    items: {},
    order: [],
};

const bookmarksSlice = createSlice({
    name: 'bookmarks',
    initialState,
    reducers: {
        addBookmark(state, action: PayloadAction<Bookmark>) {
            const b = action.payload;
            if (!state.items[b.id]) {
                state.items[b.id] = b;
                state.order.unshift(b.id); // newest first
            }
        },
        removeBookmark(state, action: PayloadAction<string>) {
            const id = action.payload;
            if (state.items[id]) {
                delete state.items[id];
                state.order = state.order.filter(x => x !== id);
            }
        },
        clearBookmarks(state) {
            state.items = {};
            state.order = [];
        },
    },
});

export const { addBookmark, removeBookmark, clearBookmarks } = bookmarksSlice.actions;
export default bookmarksSlice.reducer;

// Selectors
export const selectBookmarks = (s: RootState) => s.bookmarks.order.map(id => s.bookmarks.items[id]);
export const isBookmarked = (id: string) => (s: RootState) => Boolean(s.bookmarks.items[id]);
