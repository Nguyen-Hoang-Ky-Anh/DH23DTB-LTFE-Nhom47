import {convertToProxyURL} from "./rssService.ts";
import parseVideoSeeMore from "./parseVideoSeeMore.ts";

export async function fetchVideoSeeMore(hiddenId: string, index: number) {
    const url = new URL(`https://tuoitre.vn/nld/timelinedetailVideo/${hiddenId}/${index}.htm`);

    const response = await fetch(convertToProxyURL(url));

    if(!response.ok) {
        throw new Error("Fetch Video See More Error: " + response.status);
    }

    const raw = await response.text();
    const doc = new DOMParser().parseFromString(raw, "text/html");
    return parseVideoSeeMore(doc);
}