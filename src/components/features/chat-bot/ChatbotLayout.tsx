
import ChatMessageList, { type Message } from "./ChatbotMessageList.tsx";
import { useState } from "react";
import ChatbotInput from "./ChatbotInput.tsx";
import ChatbotHeader from "./ChatbotHeader.tsx";
import {MOCK_NEWS_CARDS} from "./chatbotMockData.ts";

const USER_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava2-bg.webp";

const BOT_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava1-bg.webp";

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
            content: "Chào bạn, hôm nay bạn cần tôi giúp gì nhỉ ?",
            isOwn: false,
            avatar: BOT_AVATAR
        },
    ]);

    const handleSendMessage = (content: string) => {
        const messageId = Date.now();

        const userMessage: Message = {
            id: messageId,
            content,
            type: "text",
            isOwn: true,
            avatar: USER_AVATAR
        };

        setMessages(prev => [...prev, userMessage]);

        setTimeout(() => {
            const botTextMessage: Message = {
                id: messageId + 1,
                content: "Dưới đây là một số bài viết có thể bạn quan tâm:",
                type: "text",
                isOwn: false,
                avatar: BOT_AVATAR
            };

            const botCardMessage: Message = {
                id: messageId + 2,
                content: "",
                type: "card",
                cards: MOCK_NEWS_CARDS,
                isOwn: false,
                avatar: BOT_AVATAR
            };

            setMessages(prev => [
                ...prev,
                botTextMessage,
                botCardMessage
            ]);
        }, 800)
    };

    if (!isOpen) return null;

    return (
        <div className="chatbot-layout">
            <div className="card chat-card">
                <ChatbotHeader onClose={onClose} />

                <div className="card-body chat-body">
                    <ChatMessageList messages={messages} />
                    <ChatbotInput onSend={handleSendMessage} />
                </div>
            </div>
        </div>
    );
}
