import type {videoRelated} from "../../../config/newsStructure.ts";
import Card from "../../ui/Card.tsx";

export interface VideoRelatedProps {
    videoRelated: videoRelated[];
}

export default function VideoTopView({videoRelated}: VideoRelatedProps) {
    return (
        <div className={'border-top text-white mb-5'}>
            <div className={'my-3'}>
                <p className={'main-title text-white'}>Video liên quan</p>
            </div>
            <div className={'video-related-grid'}>
                {videoRelated.map((item =>
                        <Card image={item.img} title={item.itemTitle} isVideo={true} date={item.date} link={item.link}
                        isWhite={true}/>
                ))}
            </div>
        </div>
    )
}
