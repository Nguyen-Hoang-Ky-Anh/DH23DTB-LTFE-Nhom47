import type {DetailVideo} from "../../services/parseDetailRelated.ts";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {fetchVideoSeeMore} from "../../services/fetchVideoSeeMore.ts";
import type {RootState} from "../store.ts";

export interface VideoSeeMoreState {
    feeds: Partial<Record<string, DetailVideo[] | null>>;
    states: Record<string, 'loading' | 'succeeded' | 'failed'>;
    currentIndex: Record<string, number>;
}

const initialState: VideoSeeMoreState = {
    feeds: {},
    states: {},
    currentIndex: {},
}

interface VideoSeeMoreArgs {
    hiddenId: string;
    seeMoreIndex: number;
}

export const fetchVideoSeeMoreThunk = createAsyncThunk(
    "videoSeeMore/videoSeeMore",
    async ({hiddenId, seeMoreIndex}: VideoSeeMoreArgs) => {

      return await fetchVideoSeeMore(hiddenId, seeMoreIndex);
    },
    {
        condition: ({hiddenId}, {getState}) => {
            const state = getState() as RootState;
            return state.videoSeeMore.states[hiddenId] !== "loading";
        }
    }
)

const videoSeeMoreSlice = createSlice({
    name: "videoSeeMoreSlice",
    initialState: initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchVideoSeeMoreThunk.pending, (state, action) => {
                state.states[action.meta.arg.hiddenId] = 'loading';
            })
            .addCase(fetchVideoSeeMoreThunk.fulfilled, (state, action) => {
                state.states[action.meta.arg.hiddenId] = 'succeeded';
                state.feeds[action.meta.arg.hiddenId] ??= [];
                state.feeds[action.meta.arg.hiddenId]?.push(...action.payload);
                state.currentIndex[action.meta.arg.hiddenId] = action.meta.arg.seeMoreIndex + 1;
            })
            .addCase(fetchVideoSeeMoreThunk.rejected, (state, action) => {
                state.states[action.meta.arg.hiddenId] = 'failed';
            })
    }
})

export default videoSeeMoreSlice.reducer;