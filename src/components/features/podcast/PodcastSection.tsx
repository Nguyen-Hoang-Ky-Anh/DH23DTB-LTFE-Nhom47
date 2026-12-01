import {useState, type ReactNode} from "react";
import {Link} from "react-router-dom";
import PodcastCard from "./PodcastCard";

interface PodcastItem {
    guid: string;
    title: string;
    image: string;
    link: string;
    description?: string;
    duration?: string;
}

type PodcastLayout = "grid" | "featured";

interface PodcastSectionProps {
    title: string;
    podcasts: PodcastItem[];
    layout?: PodcastLayout;
    hasSubContent?: boolean;
    subContentTitle?: string;
    rows?: number;
    initialCount?: number;
    categoryHref?: string;
    showMore?: boolean;
    moreLink?: string;
    hideHeader?: boolean;
    headerAction?: ReactNode;
}

const menu = [
    {slug: "Tuần này có gì", icon: ""},
    {slug: "11 giờ 30", icon: "fa-clock"},
    {slug: "Giới trẻ", icon: "fa-face-smile"},
    {slug: "Bàn tròn phái đẹp", icon: "fa-seedling"},
    {slug: "Cầu vồng hạnh phúc", icon: "fa-rainbow"},
    {slug: "Sau giờ làm", icon: "fa-briefcase"},
    {slug: "Sức khỏe của bạn", icon: "fa-heart-pulse"},
    {slug: "Doanh nghiệp tự giới thiệu", icon: "fa-building"},
    {slug: "Sáng tác ca khúc Đất nước trọn niềm vui", icon: "fa-microphone"},
];

export default function PodcastSection({
                                           title,
                                           podcasts,
                                           layout = "featured",
                                           hasSubContent = true,
                                           subContentTitle,
                                           rows = 1,
                                           initialCount,
                                           categoryHref,
                                           showMore = true,
                                           moreLink,
                                           hideHeader = false,
                                           headerAction,
                                       }: PodcastSectionProps) {

    const [visibleCount, setVisibleCount] = useState(initialCount ?? (layout === "grid" ? 8 : 1 + rows * 3));
    const featuredPodcast = podcasts[0];
    const subPodcasts = podcasts.slice(1, visibleCount);
    const hasMore = (layout === "grid" || hasSubContent) && visibleCount < podcasts.length;

    const currentMenu = menu.find(
        (item) => item.slug === title
    )

    return (
        <section className={`podcast-section podcast-layout-${layout}`}>

            {!hideHeader && (
                <div className="podcast-section-header">
                    {!headerAction && <i className={`fa-solid ${currentMenu?.icon ?? "fa-podcast"}`} style={{fontSize: "26px"}}></i>}

                    <h2>
                        {title}
                    </h2>
                    {headerAction}
                </div>
            )}

            {layout === "featured" && featuredPodcast && (
                <div className="podcast-section-featured">
                    <PodcastCard
                        title={featuredPodcast.title}
                        image={featuredPodcast.image}
                        link={featuredPodcast.link}
                        description={featuredPodcast.description}
                        category={title}
                        categoryHref={categoryHref}
                        style="horizontal"
                    />
                </div>
            )}

            {layout === "grid" && (
                <div className="podcast-section-grid">
                    {podcasts.slice(0, visibleCount).map((podcast) => (
                        <PodcastCard
                            key={podcast.guid}
                            title={podcast.title}
                            image={podcast.image}
                            link={podcast.link}
                            duration={podcast.duration}
                        />
                    ))}
                </div>
            )}

            {layout === "featured" && hasSubContent && subPodcasts.length > 0 && (
                <div className="podcast-section-subcontent">

                    {subContentTitle && (
                        <h3 className="podcast-section-subtitle">
                            {subContentTitle}
                        </h3>
                    )}

                    <div className="podcast-section-grid">
                        {subPodcasts.map((podcast) => (
                            <PodcastCard
                                key={podcast.guid}
                                title={podcast.title}
                                image={podcast.image}
                                link={podcast.link}
                                style="vertical"
                            />
                        ))}
                    </div>
                </div>
            )}

            {showMore && (moreLink || hasMore) && (
                <div className="podcast-section-footer">
                    {moreLink ? (
                        <Link to={moreLink}>Xem thêm <i className="fa-solid fa-angle-right"/></Link>
                    ) : (
                        <button type="button" onClick={() => setVisibleCount(visibleCount + (initialCount ?? 9))}>
                            Xem thêm <i className="fa-solid fa-angle-right"/>
                        </button>
                    )}
                </div>
            )}

        </section>
    );
}