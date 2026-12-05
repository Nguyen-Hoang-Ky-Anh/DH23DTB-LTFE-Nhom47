import ChatbotAvatar from "./ChatbotAvatar.tsx";
import Card from "../../ui/Card.tsx";
import type { ChatbotCard } from "./ChatbotMessageList.tsx";

interface ChatbotMessageProps {
    content?: string;
    type?: "text" | "image" | "card";
    cards?: ChatbotCard[];
    isOwn?: boolean;
    avatar: string;
}

export default function ChatbotMessage({
                                           content,
                                           type = "text",
                                           cards,
                                           isOwn = false,
                                           avatar
                                       }: ChatbotMessageProps) {
    return (
        <div className={`d-flex mb-4 ${
            isOwn ? "justify-content-end" : "justify-content-start"
        }`}>
            {!isOwn && <ChatbotAvatar src={avatar} />}

            <div className={`chat-message ${
                isOwn ? "sent me-3" : "received ms-3"
            }`}>
                {type === "text" && content && (
                    <p className="text-start small mb-0">{content}</p>
                )}

                {type === "image" && content && (
                    <img
                        src={content}
                        alt="Shared content"
                        className="chat-image"
                    />
                )}

                {type === "card" && cards && (
                    <div className="chat-card-list">
                        {cards.map((card, index) => (
                            <div key={index} className="mb-3">
                                <Card {...card} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}