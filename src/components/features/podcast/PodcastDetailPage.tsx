import {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../../store/store.ts";
import {fetchNewsDetail} from "../../../store/slice/newsDetailSlice.ts";
import {findPodcastSection} from "../../../config/podcastConfig.ts";
import {fetchNews} from "../../../store/slice/newsSlice.ts";
import PodcastBannerDetail from "./PodcastBannerDetail.tsx";
import PodcastContent from "./PodcastContent.tsx";
import PodcastSection from "./PodcastSection.tsx";
import {fetchPodcastsByDate} from "../../../services/podcastDetailService.ts";

export default function PodcastDetailPage() {
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams, setSearchParams] = useSearchParams();
    const url = searchParams.get("url");
    const date = searchParams.get("date") ?? "";
    const news = useSelector((state: RootState) => url ? state.newsDetail.feeds[url] : undefined);
    const status = useSelector((state: RootState) => url ? state.newsDetail.state[url] : undefined);
    const episode = news?.podcast;
    const category = findPodcastSection(episode?.categorySlug);
    const feed = category?.feed;
    const slug = category?.slug;
    const dateKey = slug && date ? slug + "/" + date : "";
    const [dateResult, setDateResult] = useState<{key: string; items: Awaited<ReturnType<typeof fetchPodcastsByDate>> | null}>();
    const categoryPodcasts = useSelector((state: RootState) => feed ? state.news.feeds[feed] : undefined);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (url) dispatch(fetchNewsDetail(url));
    }, [dispatch, url]);

    useEffect(() => {
        if (feed) dispatch(fetchNews(feed));
    }, [dispatch, feed]);

    useEffect(() => {
        if (!slug || !date) return;
        const controller = new AbortController();
        fetchPodcastsByDate(slug, date, controller.signal).then(items => {
            if (!controller.signal.aborted) setDateResult({key: dateKey, items});
        }).catch(() => {
            if (!controller.signal.aborted) setDateResult({key: dateKey, items: null});
        });
        return () => controller.abort();
    }, [slug, date, dateKey]);

    if (!url) return <p>Không tìm thấy URL podcast.</p>;

    const activeDate = dateKey && dateResult?.key === dateKey ? dateResult : undefined;
    const relatedItems = dateKey ? activeDate?.items ?? [] : episode?.related ?? [];

    function changeDate(value: string) {
        setDateResult(undefined);
        setSearchParams(current => {
            const params = new URLSearchParams(current);
            if (value) params.set("date", value);
            else params.delete("date");
            return params;
        }, {replace: true});
    }

    const related = new Map(relatedItems.filter(item => dateKey || item.path !== url).map(item => [item.path, {
        guid: item.path,
        title: item.title,
        link: item.path,
        image: item.image ?? "/news-placeholder.svg",
        duration: item.duration,
    }]));
    for (const item of (dateKey ? [] : categoryPodcasts ?? [])) {
        if (item.link !== url && !related.has(item.link)) {
            related.set(item.link, {...item, duration: undefined});
        }
    }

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
                    <div className="container podcast-detail-content">
                        <div className="podcast-related">
                            <PodcastSection key={url + dateKey} title="Podcast cùng chuyên mục" podcasts={[...related.values()]}
                                            layout="grid" initialCount={12} headerAction={slug && (
                                <label className="podcast-related-date d-inline-flex flex-wrap align-items-center">
                                    Xem theo ngày
                                    <input type="date" value={date} onChange={event => changeDate(event.currentTarget.value)}/>
                                </label>
                            )}/>
                            {dateKey && related.size === 0 && (
                                <p className="podcast-related-message">{!activeDate ? "Đang tải podcast…" : activeDate.items === null
                                    ? "Không thể tải podcast theo ngày." : "Không có tập podcast nào trong ngày này."}</p>
                            )}
                        </div>
                        <PodcastContent episodeCategory={episode.categorySlug ?? null}/>
                    </div>
                </>
            )}
        </div>
    );
}
