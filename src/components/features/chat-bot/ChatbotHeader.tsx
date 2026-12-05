interface ChatbotHeaderProps {
    title?: string;
    onBack?: () => void;
    onClose?: () => void;
}

export default function ChatbotHeader( {title="Live Chat", onClose, onBack }: ChatbotHeaderProps ) {
    return (
        <div className="chat-header d-flex justify-content-between align-items-center p-3">
            <button type="button" className="chat-header-btn" onClick={onBack} title="Quay lại">
                <i className="fas fa-angle-left"></i>
            </button>

            <p className="mb-0 fw-bold">{title}</p>

            <button
                type="button"
                className="chat-header-btn"
                onClick={onClose}
                aria-label="Đóng chat"
            >
                <i className="fas fa-times"></i>
            </button>
        </div>
    )
}