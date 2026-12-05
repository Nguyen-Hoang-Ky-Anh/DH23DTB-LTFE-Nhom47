import type { ChatbotCard } from "./ChatbotMessageList.tsx";
import {convertToProxyURL} from "../../../services/rssService.ts";

export const MOCK_NEWS_CARDS: ChatbotCard[] = [
    {
        image: "https://picsum.photos/seed/news1/600/400",
        title: "Công nghệ AI đang thay đổi ngành báo chí như thế nào?",
        description: "Khám phá những ứng dụng của trí tuệ nhân tạo trong lĩnh vực truyền thông.",
        date: "05/12/2026",
        link: convertToProxyURL(new URL("https://tuoitre.vn/nld/dieu-kien-de-duoc-nghi-huu-som-theo-nghi-dinh-154-1962606291426206.htm"))
    },
    {
        image: "https://picsum.photos/seed/news2/600/400",
        title: "Xu hướng chuyển đổi số tại Việt Nam",
        description: "Những bước tiến mới trong quá trình chuyển đổi số tại các doanh nghiệp.",
        date: "04/12/2026",
        link: convertToProxyURL(new URL("https://tuoitre.vn/nld/dieu-kien-de-duoc-nghi-huu-som-theo-nghi-dinh-154-1962606291426206.htm"))
    },
    {
        image: "https://picsum.photos/seed/news3/600/400",
        title: "Tương lai của ngành công nghệ thông tin",
        description: "Các xu hướng công nghệ nổi bật có thể định hình tương lai.",
        date: "03/12/2026",
        link: convertToProxyURL(new URL("https://tuoitre.vn/nld/dieu-kien-de-duoc-nghi-huu-som-theo-nghi-dinh-154-1962606291426206.htm"))
    }
];