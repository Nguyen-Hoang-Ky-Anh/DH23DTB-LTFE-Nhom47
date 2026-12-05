import ChatMessageList, {type Message} from "./ChatbotMessageList.tsx";
import {useState} from "react";
import ChatbotInput from "./ChatbotInput.tsx";
import ChatbotHeader from "./ChatbotHeader.tsx";
import { Client } from "@gradio/client";

const USER_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava2-bg.webp";

const BOT_AVATAR =
    "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava1-bg.webp";

const client = await Client.connect("LeDaiNhan3009/LTFE_ChatBot_space");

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
                query: "Giá vàng hôm nay",
                history_json: "[]",
                top_k: 5,
                threshold: 0.5,
            });
            const botMessage: Message = {
                id: messageId + 1,
                content: JSON.stringify(result.data),
                type: "text",
                isOwn: false,
                avatar: BOT_AVATAR
            };
            setMessages(prev => [...prev, botMessage]);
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
