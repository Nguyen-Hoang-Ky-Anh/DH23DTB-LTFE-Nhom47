import PodcastCarousel from "../../ui/PodcastCarousel.tsx";
import {PODCAST_SECTIONS, type PodcastSectionConfig} from "../../../config/podcastConfig.ts";
import PodcastSection from "./PodcastSection.tsx";
import type {AppDispatch, RootState} from "../../../store/store.ts";
import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import {fetchNews} from "../../../store/slice/newsSlice.ts";
import PodcastBanner from "./PodcastBanner.tsx";

const podcastCategories = PODCAST_SECTIONS.filter(section => section.slug);

interface PodcastContentProps {
    section?: PodcastSectionConfig;
    episodeCategory?: string | null;
}

export default function PodcastContent({section, episodeCategory}: PodcastContentProps) {
    const dispatch = useDispatch<AppDispatch>();
    const inDetail = episodeCategory !== undefined;

    const feeds = useSelector(
        (state: RootState) => state.news.feeds
    );

    useEffect(() => {
        if (section) dispatch(fetchNews(section.feed));
        if (episodeCategory !== undefined) {
            podcastCategories.forEach(category => {
                if (category.slug !== episodeCategory) dispatch(fetchNews(category.feed));
            });
        }
    }, [dispatch, section, episodeCategory]);


    if (section) {
        const podcasts = feeds[section.feed] ?? [];

        return (
            <>
                <PodcastBanner title={section.title} />
                <div className="container mt-4">
                    <div className="mx-5">
                        <PodcastSection
                            key={section.slug}
                            title={section.title}
                            podcasts={podcasts}
                            layout={section.layout}
                            hasSubContent={section.hasSubContent}
                            subContentTitle={section.subContentTitle}
                            categoryHref={"/podcast/" + section.slug}
                            rows={3}
                            hideHeader
                        />
                    </div>
                </div>
            </>
        );
    }

    const sections = inDetail ? podcastCategories.filter(category => category.slug !== episodeCategory) : PODCAST_SECTIONS;

    return (
        <>
            {!inDetail && <PodcastCarousel sections={podcastCategories}/>}
            <div className={inDetail ? "mt-4" : "container mt-4"}>
                <div className={inDetail ? undefined : "mx-5"}>
                    {sections.map(s => {
                        const href = s.slug ? "/podcast/" + s.slug : undefined;
                        return (
                            <PodcastSection
                                key={s.slug ?? s.title}
                                title={s.title}
                                podcasts={feeds[s.feed] ?? []}
                                layout={s.layout}
                                hasSubContent={s.hasSubContent}
                                subContentTitle={s.subContentTitle}
                                rows={s.rows}
                                showMore={s.showMore}
                                categoryHref={href}
                                moreLink={s.moreLink ?? href}
                            />
                        );
                    })}
                </div>
            </div>
        </>
    );
}