import {newsDetailHref} from "../../../utils/newsDetailURL.ts";
import {Link} from "react-router-dom";
import {fetchPodcastDuration} from "../../../services/podcastService.ts";
import {useEffect, useState} from "react";

interface PodcastCardProps {
    title: string;
    image: string;
    link: string;
    description?: string;
    style?: "vertical" | "horizontal";
    category?: string;
    categoryHref?: string;
    duration?: string;
}

export default function PodcastCard({title, image, link, description, style = "vertical", category, categoryHref, duration: knownDuration}: PodcastCardProps) {
    const [duration, setDuration] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchDuration() {
            try {
                setLoading(true);

                const result = await fetchPodcastDuration(link);

                setDuration(result);
            } catch (error) {
                console.error("Fetch duration failed:", error);
            } finally {
                setLoading(false);
            }
        }

        if (link && !knownDuration) {
            fetchDuration();
        }
    }, [link, knownDuration]);

    const time = knownDuration || duration;

    if (style === "vertical") {
        return (
            <div className="card shadow h-100">
                <Link to={newsDetailHref(link)}>
                    <img className="card-img" src={image} alt={title} loading="lazy"
                         onError={event => {
                             const img = event.currentTarget;
                             if (img.getAttribute("src") !== "/news-placeholder.svg") img.src = "/news-placeholder.svg";
                         }}/>
                </Link>
                <div className="card-body">
                    <p className="card-title text-start" style={{fontWeight: "bold"}}>
                        <Link to={newsDetailHref(link)}>{title}</Link>
                    </p>
                    {description && <p className="card-description">{description}</p>}
                    <div className="d-flex align-items-center gap-1">
                        <Link to={newsDetailHref(link)} className="podcast-duration">
                            <span className="video-play-icon-podcast">
                                <i className="fa fa-play"></i>
                            </span>
                        </Link>
                        <span className="podcast-duration-text">
                            {loading
                                ? "Đang lấy thời lượng..."
                                : time || "Chưa có thời lượng"}
                        </span>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="podcast-featured-card">
            <Link to={newsDetailHref(link)}><img className="horizontal-card-image" src={image} alt={title}/></Link>
            <div className="horizontal-card-content">
                {categoryHref ? (
                    <Link to={categoryHref} className="podcast-category">
                        {category} <i className="fa-solid fa-angle-right"/>
                    </Link>
                ) : category && <span className="podcast-category">{category}</span>}
                <h3 className="horizontal-card-title">
                    <Link to={newsDetailHref(link)}>{title}</Link>
                </h3>
                <p className="horizontal-card-description">{description}</p>
                <div className="podcast-audio-actions">
                    <Link to={newsDetailHref(link)} className="podcast-duration">
                            <span className="video-play-icon-podcast">
                                <i className="fa fa-play"></i>
                            </span>
                            Nghe podcast
                    </Link>
                    <span className="podcast-duration-text">
                            {loading
                                ? "Đang lấy thời lượng..."
                                : time || "Chưa có thời lượng"}
                    </span>
                </div>
            </div>
        </div>
    )
}