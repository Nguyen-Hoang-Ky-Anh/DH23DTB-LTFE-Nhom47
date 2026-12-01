import {convertToProxyURL} from "../services/rssService.ts";

export function newsDetailHref(proxyURL: string): string {
    return `/news-detail?${new URLSearchParams({url: proxyURL})}`;
}

export function fromLinkToDetailHref(newsUrl: string): string {
    return newsDetailHref(convertToProxyURL(new URL (newsUrl)));
}