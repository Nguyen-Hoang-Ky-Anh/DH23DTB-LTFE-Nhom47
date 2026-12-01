import {Link} from "react-router-dom";
import type {NewsStructure} from "../../../config/newsStructure.ts";

interface PodcastBannerDetailProps {
    title: string;
    description: string;
    date: string;
    episode: NonNullable<NewsStructure["podcast"]>;
    categoryHref?: string;
}

export default function PodcastBannerDetail({title, description, date, episode, categoryHref}: PodcastBannerDetailProps) {
    return (
        <article className="podcast-banner podcast-detail-banner">
            <div className="container podcast-detail-episode d-flex flex-wrap align-items-center">
                {episode.image && <img className="podcast-detail-image" src={episode.image} alt=""/>}
                <div className="podcast-detail-info">
                    <div className="podcast-detail-meta d-flex flex-wrap align-items-center">
                        {categoryHref ? (
                            <Link to={categoryHref} className="d-inline-flex align-items-center">{episode.category} <i className="fa-solid fa-angle-right"/></Link>
                        ) : episode.category}
                        {date && <span>{date}</span>}
                    </div>
                    <h1>{title}</h1>
                    {description && <p>{description}</p>}
                    {episode.audio ? (
                        <audio className="w-100 mt-3" controls crossOrigin="anonymous" preload="metadata" src={episode.audio}/>
                    ) : <p className="mt-3">Audio của tập này hiện không khả dụng.</p>}
                </div>
            </div>
        </article>
    );
}
