import {Fragment, useEffect} from "react";
import {useSearchParams, useNavigate, useLocation, Link} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../../store/store.ts";
import {fetchNewsDetail} from "../../../store/slice/newsDetailSlice.ts";
import VideoPlayer from "../news-detail/detail-components/VideoPlayer.tsx";
import {findChildrenSectionBySectionKey, findSectionByFeedName} from "../../../config/newsSectionConfig.ts";
import NewsDetailRenderer from "../news-detail/NewsDetailRenderer.tsx";
import CommentBlock from "../../ui/CommentBlock.tsx";
import VideoRelated from "./VideoRelated.tsx";
import VideoSeeMore from "./VideoSeeMore.tsx";

export default function VideoDetailPage() {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const location = useLocation();

    const [searchParams] = useSearchParams();
    const url = searchParams.get("url");

    const news = useSelector((state: RootState) =>
        url ? state.newsDetail.feeds[url] : undefined
    );
    useEffect(() => {
        if (url) {
            dispatch(fetchNewsDetail(url));
        }
    }, [dispatch, url]);

    useEffect(() => {
        if (news?.layout && news.layout !== "video") {
            navigate(
                location.pathname.replace(
                    /^\/video-detail/,
                    "/news-detail"
                ) + location.search,
                {replace: true}
            );
        }
    }, [
        news?.layout,
        location.pathname,
        location.search,
        navigate
    ]);

    if (!news || news.layout !== "video") {
        return null;
    }
    console.log(news.hiddenId)
    return (
        <div className="video-detail-page">
            <title>{news.detailTitle}</title>
            <div className={'video-detail-top'}>
                <div className={'container d-flex flex-column text-start text-white'}>
                    <div className="video-breadcrumb text-center my-2">
                        {news.typeOfNews?.length ? (
                            news.typeOfNews.map((item, index) => {
                                const section = findSectionByFeedName(item.feedName)
                                    ?? findChildrenSectionBySectionKey(item.feedName);

                                return (
                                    <Fragment key={item.feedName}>
                                        {index > 0 && (
                                            <span className="breadcrumb-separator">›</span>
                                        )}

                                        <Link
                                            to={section?.href ?? "/video"}
                                            className="breadcrumb-link"
                                        >
                                            {item.title}
                                        </Link>
                                    </Fragment>
                                );
                            })
                        ) : (
                            <Link to="/video" className="breadcrumb-link">
                                Video
                            </Link>
                        )}
                    </div>
                    <div className={'main-video'}>
                        {news.mainVideo && <VideoPlayer video={news.mainVideo}/>}
                    </div>

                    <div className={'mx-5 px-5 py-3 mb-3 d-flex flex-column gap-3'}>
                        <p className={'video-detail-title'}>{news.detailTitle}</p>
                        <div className={'d-flex flex-row justify-content-between align-item-center '}>
                            <div className={'d-flex align-items-center'}>
                                <p className={'video-author'}> {news.detailAuthor.map(author => author + " ")} </p>
                                <p className={'video-time'}> {news.detailTime}</p>
                            </div>

                            <div className={'d-flex flex-start flex-row gap-2 align-items-center'}>
                                <Link to={"_"} className={'video-social-icon'}><i
                                    className="fa-solid fa-link"></i></Link>
                                <Link to={"_"} className={'video-social-icon'}><i className="fa-brands fa-facebook"></i></Link>
                                <Link to={"_"} className={'video-social-icon'}><i
                                    className="fa-solid fa-comment"></i></Link>
                                <Link to={"_"} className={'video-social-icon'}><i className="fa-solid fa-bookmark"></i></Link>
                            </div>
                        </div>

                        <p>{news.detailSapo}</p>
                    </div>
                    {news.videoRelated && <VideoRelated videoRelated={news.videoRelated}/>}
                </div>
            </div>
            <div className={'container text-start my-4'}>
                <div className={'px-5 mx-5 pb-3'}>
                    <NewsDetailRenderer content={news.detailContent}/>
                    <CommentBlock/>
                </div>
            </div>
            {news.hiddenId && <VideoSeeMore hiddenId={news.hiddenId}/>}
        </div>
    );
}