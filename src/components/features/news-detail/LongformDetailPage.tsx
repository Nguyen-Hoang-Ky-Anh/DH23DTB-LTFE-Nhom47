import {useEffect} from "react";
import {useSearchParams} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../../store/store.ts";
import {fetchNewsDetail} from "../../../store/slice/newsDetailSlice.ts";
import LongformArticle from "./LongformArticle.tsx";

export default function LongformDetailPage() {
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams] = useSearchParams();
    const url = searchParams.get("url");
    const news = useSelector((state: RootState) => url ? state.newsDetail.feeds[url] : undefined);
    const status = useSelector((state: RootState) => url ? state.newsDetail.state[url] : undefined);

    useEffect(() => {
        if (url) dispatch(fetchNewsDetail(url));
    }, [dispatch, url]);

    if (!url) return <p>Không tìm thấy URL bài báo.</p>;
    if (status === "failed") return <p>Không thể tải nội dung bài báo.</p>;
    if (!news) return <p>Đang tải bài báo...</p>;
    if (!news.longform) return <p>Không tìm thấy bài Longform.</p>;

    return <LongformArticle title={news.detailTitle} article={news.longform}/>;
}
