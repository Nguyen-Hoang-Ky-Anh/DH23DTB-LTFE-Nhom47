import type {DetailVideo} from "./parseDetailRelated.ts";

export default function parseVideoSeeMore(doc: Document): DetailVideo[] {
    const items = doc.querySelectorAll(".box-category-item");

    if (!items) {
        return []
    }

    return Array.from(items).map(item => {
        return {
            img: item.querySelector(".box-category-avatar")?.getAttribute("src") ?? "",
            itemTitle: item.querySelector(".box-category-title-text a")?.textContent ?? "",
            link: item.querySelector(".box-category-title-text a")?.getAttribute("href") ?? "",
            date: item.querySelector(".box-category-time ")?.textContent ?? "",
        }
    })
}