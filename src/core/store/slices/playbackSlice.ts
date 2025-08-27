import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '..';

type PlaybackState = {
    speaking: boolean;
    rate: number;     // 0.5–2.0
    pitch: number;    // 0.5–2.0
    lastUtterance?: string | null;
};

const initialState: PlaybackState = {
    speaking: false,
    rate: 1.0,
    pitch: 1.0,
    lastUtterance: null,
};

const playbackSlice = createSlice({
    name: 'playback',
    initialState,
    reducers: {
        setSpeaking(state, action: PayloadAction<boolean>) {
            state.speaking = action.payload;
        },
        setRate(state, action: PayloadAction<number>) {
            state.rate = action.payload;
        },
        setPitch(state, action: PayloadAction<number>) {
            state.pitch = action.payload;
        },
        setLastUtterance(state, action: PayloadAction<string | null>) {
            state.lastUtterance = action.payload;
        },
    },
});

export const { setSpeaking, setRate, setPitch, setLastUtterance } = playbackSlice.actions;
export default playbackSlice.reducer;

export const selectSpeaking = (s: RootState) => s.playback.speaking;
export const selectPlaybackConfig = (s: RootState) => ({ rate: s.playback.rate, pitch: s.playback.pitch });
