import { useState } from "react";

import ThemeToggleButton from "./ThemeToggleButton.tsx";
import UpToTopButton from "./UpToTopButton.tsx";
import ChatbotButton from "./ChatbotButton.tsx";
import ChatbotLayout from "../../features/chat-bot/ChatbotLayout.tsx";

export default function FloatingPageButtons() {
    const [isChatOpen, setIsChatOpen] = useState(false);

    const toggleChat = () => {
        setIsChatOpen(prev => !prev);
    };

    const closeChat = () => {
        setIsChatOpen(false);
    };

    return (
        <>
            <div className="floating-page-buttons">
                <ThemeToggleButton />
                <ChatbotButton onClick={toggleChat} />
                <UpToTopButton />
            </div>

            <ChatbotLayout
                isOpen={isChatOpen}
                onClose={closeChat}
            />
        </>
    );
}
