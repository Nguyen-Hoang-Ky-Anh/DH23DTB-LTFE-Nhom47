import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {RootState} from "../store.ts";
import type {DetailTopView} from "../../services/parseDetailTopView.ts";
import fetchDetailTopViews from "../../services/fetchDetailTopViews.ts";

interface DetailTopViewState {
    feeds: Record<string, DetailTopView[] | null>;
    state: Record<string, 'loading' | 'succeeded' | 'failed'>;
}

const initialState: DetailTopViewState = {
    feeds: {},
    state: {}
};

export const fetchDetailTopViewThunk = createAsyncThunk(
    "detailTopView/fetchDetailTopView",
    async (hiddenId: string) => {
        return await fetchDetailTopViews(hiddenId);
    },
    {
        condition: (hiddenId, {getState}) => {
            const state = (getState() as RootState).detailHistory;
            return !state.feeds[hiddenId] && state.state[hiddenId] !== 'loading';
        }
    }
);

const detailTopViewSlice = createSlice({
    name: "detailTopView",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchDetailTopViewThunk.pending, (state, action) => {
                state.state[action.meta.arg] = 'loading';
            })
            .addCase(fetchDetailTopViewThunk.fulfilled, (state, action) => {
                state.feeds[action.meta.arg] = action.payload;
                state.state[action.meta.arg] = 'succeeded';
            })
            .addCase(fetchDetailTopViewThunk.rejected, (state, action) => {
                state.state[action.meta.arg] = 'failed';
            });
    }
});

export default detailTopViewSlice.reducer;