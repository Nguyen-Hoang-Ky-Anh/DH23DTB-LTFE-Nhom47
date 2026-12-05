
import { useState } from "react";
import * as React from "react";

interface ChatInputProps {
    onSend: (message: string) => void;
}

export default function ChatbotInput({ onSend }: ChatInputProps) {
    const [message, setMessage] = useState("");

    const handleSend = () => {
        const context = message.trim();

        if (!context) return;

        onSend(context);
        setMessage("");
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLTextAreaElement>
    ) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-input">
            <div className="d-flex gap-2 align-items-end">
                <textarea
                    className="form-control"
                    rows={2}
                    placeholder="Nhập chủ đề bạn muốn tìm..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <button
                    type="button"
                    className="btn btn-send"
                    onClick={handleSend}
                    disabled={!message.trim()}
                    aria-label="Gửi tin nhắn"
                >
                    <i className="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
    );
}
