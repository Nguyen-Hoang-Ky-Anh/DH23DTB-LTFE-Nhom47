interface ChatbotButtonProps {
    onClick: () => void;
}

export default function ChatbotButton({ onClick }: ChatbotButtonProps) {
    return (
        <button
            type="button"
            className="btn btn-outline-secondary floating-page-button up-to-top-btn"
            title="Chatbot"
            onClick={onClick}
        >
            <i className="fa-solid fa-robot"></i>
        </button>
    )
}