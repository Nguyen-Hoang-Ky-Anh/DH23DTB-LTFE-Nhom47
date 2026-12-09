import ChatMessageList, {type ChatbotCard, type Message} from "./ChatbotMessageList.tsx";
import {useState} from "react";
import ChatbotInput from "./ChatbotInput.tsx";
import ChatbotHeader from "./ChatbotHeader.tsx";
import {convertToProxyURL} from "../../../services/rssService.ts";
import {fetchNewsImage} from "../../../services/fetchNewsImage.ts";

const USER_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava2-bg.webp";

const BOT_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava1-bg.webp";

const CHATBOT_API_URL = import.meta.env.VITE_CHATBOT_API_URL;

interface ChatbotSearchResult {
    title: string;
    description: string;
    category: string;
    link: string;
    pubDate: string;
    similarity: number;
}

interface ChatbotSearchResponse {
    results: ChatbotSearchResult[];
    answer: string | null;
    needs_search: boolean;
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

        const history = messages
            .filter(message => typeof message.content === "string" && message.content.trim())
            .slice(-8)
            .map(message => ({
                role: message.isOwn ? "user" : "assistant",
                content: message.content!
            }));

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);
        try {
            const result = await fetch(`${CHATBOT_API_URL}/search`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: content,
                    history,
                    top_k: 5,
                    threshold: 0.5
                })
            });

            if (!result.ok) {
                throw new Error(`Chatbot API returned ${result.status}`);
            }

            const data: ChatbotSearchResponse = await result.json();
            if (data.answer) {
                const answerMessage: Message = {
                    id: messageId + 1,
                    content: data.answer,
                    type: "text",
                    isOwn: false,
                    avatar: BOT_AVATAR
                };
                setMessages(prev => [...prev, answerMessage]);
            }

            if (!data.needs_search) {
                return;
            }

            const articles = data.results.flatMap(({title, description, link}) => {
                try {
                    const url = new URL(link);
                    const card: ChatbotCard = {
                        title,
                        description,
                        image: "/news-placeholder.svg",
                        link: convertToProxyURL(url),
                    };
                    return [{url, card}];
                } catch {
                    return [];
                }
            });
            const cards = articles.map(({card}) => card);

            if (cards.length > 0) {
                const botMessage: Message = {
                    id: messageId + 2,
                    type: "card",
                    cards,
                    isOwn: false,
                    avatar: BOT_AVATAR
                };
                setMessages(prev => [...prev, botMessage]);

                for (const {url, card} of articles) {
                    loadCardImage(botMessage.id, url, card);
                }
            } else if (!data.answer) {
                const noResultMessage: Message = {
                    id: messageId + 2,
                    content: "Không tìm thấy bài viết phù hợp.",
                    type: "text",
                    isOwn: false,
                    avatar: BOT_AVATAR
                };
                setMessages(prev => [...prev, noResultMessage]);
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
