import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../../../store/store.ts";
import {useEffect} from "react";
import {fetchDetailTopViewThunk} from "../../../../store/slice/detailTopViewSlice.ts";
import HorizontalCard from "../../../ui/HorizontalCard.tsx";

export interface DetailTopViewProps  {
    hiddenId: string,
}

export default function DetailTopView({hiddenId}:DetailTopViewProps) {
    const dispatch = useDispatch<AppDispatch>();
    const topView = useSelector((state: RootState) =>
         state.detailTopView.feeds[hiddenId]
    );

    useEffect(() => {
        dispatch(fetchDetailTopViewThunk(hiddenId))
    }, [dispatch, hiddenId]);

    if(topView) {
        return (
            <div>
                <p className={'top-view-title mb-3'}>Tin xem nhiều</p>
                {topView.map((item) =>
                <HorizontalCard image={item.img} title={item.itemTitle} link={item.link}/>
                )}
            </div>
        )
    }
}