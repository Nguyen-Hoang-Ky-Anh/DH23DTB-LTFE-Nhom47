import {convertToProxyURL} from "./rssService.ts";

export async function fetchNewsImage(articleUrl: URL): Promise<string | undefined> {
    try {
        const response = await fetch(convertToProxyURL(articleUrl));
        if (!response.ok) return;

        const html = await response.text();
        const doc = new DOMParser().parseFromString(html, "text/html");
        const src = doc.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content.trim();
        if (!src) return;

        const image = URL.parse(src, articleUrl);
        if (image?.protocol === "https:") return image.href;
    } catch {
        return undefined;
    }
}
