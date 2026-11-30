import {convertToProxyURL} from "./rssService.ts";
import parseDetailRelated from "./parseDetailRelated.ts";

export default async function fetchDetailTopViews(hiddenId: string) {
    const url = new URL (`https://tuoitre.vn/nld/detail-most-view-${hiddenId}.htm`);

    const response = await fetch(convertToProxyURL(url));

    if(!response.ok) {
        throw new Error("Fetch top views error: " + response.status);
    }

    const text =  await response.text();
    const doc = new DOMParser().parseFromString(text, "text/html");
    return parseDetailRelated(doc);
}