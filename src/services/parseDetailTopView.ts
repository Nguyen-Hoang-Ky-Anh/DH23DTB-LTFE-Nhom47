export interface DetailTopView {
    img: string;
    itemTitle: string;
    link: string;
}

export default function parseDetailTopView(doc: Document,): DetailTopView[] {
    const items = doc.querySelector(".box-category-middle")?.querySelectorAll(".box-category-item");

    if (!items) {
        return []
    }

    return Array.from(items).map(item => {
        return {
            img: item.querySelector(".box-category-avatar")?.getAttribute("src") ?? "",
            itemTitle: item.querySelector(".box-category-title-text a")?.textContent ?? "",
            link: item.querySelector(".box-category-title-text a")?.getAttribute("href") ?? ""
        }
    })

}