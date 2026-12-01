import {useEffect} from "react";
import {useSearchParams} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../../store/store.ts";
import {fetchNewsDetail} from "../../../store/slice/newsDetailSlice.ts";
import {findPodcastSection} from "../../../config/podcastConfig.ts";
import PodcastBannerDetail from "./PodcastBannerDetail.tsx";

export default function PodcastDetailPage() {
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams] = useSearchParams();
    const url = searchParams.get("url");
    const news = useSelector((state: RootState) => url ? state.newsDetail.feeds[url] : undefined);
    const status = useSelector((state: RootState) => url ? state.newsDetail.state[url] : undefined);
    const episode = news?.podcast;
    const category = findPodcastSection(episode?.categorySlug);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (url) dispatch(fetchNewsDetail(url));
    }, [dispatch, url]);

    if (!url) return <p>Không tìm thấy URL podcast.</p>;

    return (
        <div className="podcast-detail text-start">
            {!news && status !== "failed" && <p className="container py-4">Đang tải podcast…</p>}
            {status === "failed" && <p className="container py-4">Không thể tải tập podcast này.</p>}
            {news && !episode && <p className="container py-4">Không tìm thấy tập podcast này.</p>}
            {news && episode && (
                <>
                    <title>{news.detailTitle}</title>
                    <PodcastBannerDetail key={url} title={news.detailTitle} description={news.detailSapo}
                                         date={news.detailTime} episode={episode}
                                         categoryHref={category ? "/podcast/" + category.slug : undefined}/>
                </>
            )}
        </div>
    );
}
