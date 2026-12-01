import type {NewsStructure} from "../config/newsStructure.ts";

function mediaURL(value?: string | null) {
    if (!value) return undefined;
    const url = URL.parse(value);
    return url?.protocol === "https:" && !url.username && !url.password ? url.href : undefined;
}

export function parsePodcastDetail(doc: Document, focus: Element, player: Element): NewsStructure {
    const title = focus.querySelector("h1 [data-role='title']")?.textContent.trim() || doc.title;

    const playerScript = player.id && Array.from(doc.scripts).find(script =>
        script.textContent.includes(player.id) && script.textContent.includes("playerInitScript(")
    );
    const audio = mediaURL(player.getAttribute("src"))
        ?? mediaURL(player.querySelector("source")?.getAttribute("src"))
        ?? mediaURL(playerScript ? playerScript.textContent.match(/\bfile\s*:\s*['"]([^'"]+\.(?:mp3|m4a|ogg|wav)(?:\?[^'"]*)?)['"]/i)?.[1] : undefined);

    const canonical = doc.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
    const articlePath = canonical ? URL.parse(canonical)?.pathname : undefined;
    const related = parsePodcastList(doc, articlePath);

    const category = focus.querySelector(".box-info .cate a");
    return {
        layout: "podcast",
        detailTitle: title,
        detailSapo: focus.querySelector("[data-role='sapo']")?.textContent.trim() ?? "",
        detailTime: focus.querySelector(".box-info .date")?.textContent.trim() ?? "",
        detailAuthor: [],
        detailContent: [],
        podcast: {
            image: mediaURL(focus.querySelector(".box-item img.box-category-avatar")?.getAttribute("src"))
                ?? mediaURL(doc.querySelector("meta[property='og:image']")?.getAttribute("content")),
            category: category?.textContent.trim(),
            categorySlug: category?.getAttribute("href")?.match(/^\/nld\/podcast\/([a-z\d-]+)\.htm$/i)?.[1],
            audio,
            related,
        },
    };
}

function parsePodcastList(doc: Document, articlePath?: string) {
    return Array.from(doc.querySelectorAll("[data-cd-key^='audioinzone:'] .box-category-item-sub"))
        .flatMap(item => {
            const link = item.querySelector("a.box-category-link-title[href^='/nld/podcast/'][href$='.htm']");
            const href = link?.getAttribute("href");
            const title = link?.textContent.trim();
            if (!href || href === articlePath || !title) return [];

            return [{
                path: "/news-detail-proxy" + href,
                title,
                image: mediaURL(item.querySelector("img.box-category-avatar")?.getAttribute("src")),
                duration: item.querySelector(".box-radio-time")?.textContent.trim(),
            }];
        });
}

export async function fetchPodcastsByDate(slug: string, date: string, signal: AbortSignal) {
    if (!/^[a-z\d-]+$/.test(slug) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error("Invalid podcast date or category");
    }
    const day = date.split("-").reverse().join("-");
    const response = await fetch("/nld/podcast/" + slug + "/" + day + ".htm", {signal});
    if (!response.ok) throw new Error("Podcast date HTTP " + response.status);
    const doc = new DOMParser().parseFromString(await response.text(), "text/html");
    return parsePodcastList(doc);
}
