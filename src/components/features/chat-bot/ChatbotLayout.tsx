import ChatMessageList, {type ChatbotCard, type Message} from "./ChatbotMessageList.tsx";
import {useState} from "react";
import ChatbotInput from "./ChatbotInput.tsx";
import ChatbotHeader from "./ChatbotHeader.tsx";
import { Client } from "@gradio/client";
import {convertToProxyURL} from "../../../services/rssService.ts";
import {fetchNewsImage} from "../../../services/fetchNewsImage.ts";

const USER_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava2-bg.webp";

const BOT_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava1-bg.webp";

const client = await Client.connect("LeDaiNhan3009/LTFE_ChatBot_space");
interface ChatbotSearchResult {
    title: string;
    description: string;
    category: string;
    link: string;
    pubDate: string;
    similarity: number;
}

interface ChatbotLayoutProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ChatbotLayout({
                                          isOpen,
                                          onClose
                                      }: ChatbotLayoutProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            content: "Chào bạn, hôm nay bạn cần tôi giúp gì nhỉ?",
            isOwn: false,
            avatar: BOT_AVATAR
        }
    ]);

    const [isLoading, setIsLoading] = useState(false);

    async function loadCardImage(replyId: number, url: URL, card: ChatbotCard) {
        const image = await fetchNewsImage(url);
        if (!image) return;

        setMessages(prev => prev.map(message => {
            if (message.id !== replyId || !message.cards) return message;

            const cards = message.cards.map(item => item === card ? {...item, image} : item);
            return {...message, cards};
        }));
    }

    const handleSendMessage = async (content: string) => {
        if (!content.trim() || isLoading) return;
        const messageId = Date.now();
        const userMessage: Message = {
            id: messageId,
            content,
            type: "text",
            isOwn: true,
            avatar: USER_AVATAR
        };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);
        try {
            const result = await client.predict("/search", {
                query: content,
                history_json: "[]",
                top_k: 5,
                threshold: 0.5,
            });

            const [response] = result.data as [{results: ChatbotSearchResult[]}];
            const articles = response.results.flatMap(({title, description, link}) => {
                const url = URL.parse(link);
                if (!url) return [];

                const card: ChatbotCard = {
                    title,
                    description,
                    image: "/news-placeholder.svg",
                    link: convertToProxyURL(url),
                };
                return [{url, card}];
            });
            const cards = articles.map(({card}) => card);

            const botMessage: Message = {
                id: messageId + 1,
                type: cards.length ? "card" : "text",
                cards,
                content: cards.length ? undefined : "Không tìm thấy bài viết phù hợp.",
                isOwn: false,
                avatar: BOT_AVATAR
            };
            setMessages(prev => [...prev, botMessage]);

            for (const {url, card} of articles) {
                loadCardImage(botMessage.id, url, card);
            }
        } catch (error) {
            console.error("Chatbot API error:", error);
            const errorMessage: Message = {
                id: messageId + 1,
                content: "Xin lỗi, hiện tại chatbot không thể xử lý yêu cầu của bạn. Vui lòng thử lại sau.",
                type: "text",
                isOwn: false,
                avatar: BOT_AVATAR
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="chatbot-layout">
            <div className="card chat-card">
                <ChatbotHeader onClose={onClose}/>

                <div className="card-body chat-body">
                    <ChatMessageList messages={messages}/>
                    <ChatbotInput
                        onSend={handleSendMessage}
                    />
                </div>
            </div>
        </div>
    );
}
