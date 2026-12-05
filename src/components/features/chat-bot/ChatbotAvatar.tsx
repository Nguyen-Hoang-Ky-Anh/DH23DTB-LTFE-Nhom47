interface ChatbotAvatarProps {
    src: string;
    alt?: string;
}

export default function ChatbotAvatar( {src, alt}: ChatbotAvatarProps) {
    return (
        <img
            src={src}
            alt={alt}
            className="chat-avatar"
        />
    )
}