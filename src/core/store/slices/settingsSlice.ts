import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '..';

type ThemeMode = 'light' | 'dark' | 'system';

type SettingsState = {
    theme: ThemeMode;
    language: 'en' | 'de';
};

const initialState: SettingsState = {
    theme: 'system',
    language: 'en',
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme(state, action: PayloadAction<ThemeMode>) {
            state.theme = action.payload;
        },
        setLanguage(state, action: PayloadAction<'en' | 'de'>) {
            state.language = action.payload;
        },
    },
});

export const { setTheme, setLanguage } = settingsSlice.actions;
export default settingsSlice.reducer;

export const selectTheme = (s: RootState) => s.settings.theme;
export const selectLanguage = (s: RootState) => s.settings.language;
