import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer, persistStore } from 'redux-persist';

// import bookmarks from './slices/bookmarksSlice';
import playback from './slices/playbackSlice';
// import settings from './slices/settingsSlice';

const rootReducer = combineReducers({ playback });

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['bookmarks', 'settings'], // keep playback ephemeral if you want
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (gDM) => gDM({ serializableCheck: false }),
});

export const persistor = persistStore(store);

// Typed hooks
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
