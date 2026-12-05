import ChatbotMessage from "./ChatbotMessage.tsx";

export interface ChatbotCard {
    image: string;
    title: string;
    description?: string;
    feature?: boolean;
    isVideo?: boolean;
    date?: string;
    link?: string;
    isWhite?: boolean;
}

export interface Message {
    id: number;
    content?: string;
    type?: "text" | "image" | "card";
    cards?: ChatbotCard[];
    isOwn?: boolean;
    avatar: string;
}

interface ChatMessageListProps {
    messages: Message[];
}

export default function ChatMessageList({messages}: ChatMessageListProps) {
    return (
        <div className="chat-message-list">
            {messages.map((message) => (
                <ChatbotMessage
                    key={message.id}
                    content={message.content}
                    type={message.type}
                    cards={message.cards}
                    isOwn={message.isOwn}
                    avatar={message.avatar}
                />
            ))}
        </div>
    );
}