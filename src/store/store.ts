import {configureStore} from "@reduxjs/toolkit";
import newsReducer from "./slice/newsSlice";
import exchangeRateReducer from "./slice/currencyRateSlice";
import goldPriceReducer from "./slice/goldPriceSlice";
import vietLottReducer from "./slice/vietLottSlice";
import soccerMatchesCompetitionsReducer from "./slice/soccerMatchesCompetitionSlice.ts";
import soccerStandingsCompetitionsReducer from "./slice/soccerStandingsCompetitionSlice.ts";
import worldCupReducer from "./slice/worldCupSlice";
import newsDetailReducer from "./slice/newsDetailSlice.ts";
import themeReducer from "./slice/themeSlice.ts";
import detailHistoryReducer from "./slice/detailHistorySlice.ts";
import detailTopViewReducer from "./slice/detailTopViewSlice.ts"
import videoSeeMoreReducer from "./slice/videoSeeMoreSlice.ts"

export const store = configureStore({
    reducer : {
        news: newsReducer,
        exchangeRate: exchangeRateReducer,
        goldPrice: goldPriceReducer,
        vietLott: vietLottReducer,
        soccerMatches: soccerMatchesCompetitionsReducer,
        soccerStanding: soccerStandingsCompetitionsReducer,
        worldCup: worldCupReducer,
        newsDetail: newsDetailReducer,
        theme: themeReducer,
        detailHistory: detailHistoryReducer,
        detailTopView: detailTopViewReducer,
        videoSeeMore: videoSeeMoreReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

