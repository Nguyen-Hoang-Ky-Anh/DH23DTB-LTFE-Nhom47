import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../../store/store.ts";
import {fetchVideoSeeMoreThunk} from "../../../store/slice/videoSeeMoreSlice.ts";
import Card from "../../ui/Card.tsx";
import {useEffect} from "react";

export interface VideoSeeMoreProps {
    hiddenId: string,
}

export default function VideoSeeMore({hiddenId}: VideoSeeMoreProps) {
    const dispatch = useDispatch<AppDispatch>();

    const {feeds, states, currentIndex} = useSelector((state: RootState) =>
        state.videoSeeMore
    )

    const videos = feeds[hiddenId] ?? [];
    useEffect(() => {
        if (states[hiddenId] === undefined) {
            dispatch(fetchVideoSeeMoreThunk({
                hiddenId,
                seeMoreIndex: 1
            }));
        }
    }, [dispatch, hiddenId, states]);

    const handleSeeMore = () => {
        dispatch(fetchVideoSeeMoreThunk({
            hiddenId,
            seeMoreIndex: currentIndex[hiddenId] ?? 2
        }));
    };
    return (
        <div className={'container text-start border-top px-0'}>
            <p className={'main-title my-2'}>Xem thêm</p>
            <div className={'video-see-more-grid'}>
                {videos?.map(video =>
                    <Card image={video.img} title={video.itemTitle} isVideo={true} date={video.date}
                    link={video.link}/>
                )}
            </div>

            <button onClick={handleSeeMore} disabled={states[hiddenId] === 'loading'}
            className={'btn w-100 border rounded video-see-more-btn my-4'}>
                Xem thêm
            </button>
        </div>
    )
}