import {useRef, useState} from "react";
import {Link} from "react-router-dom";
import type {NewsStructure} from "../../../config/newsStructure.ts";

interface PodcastBannerDetailProps {
    title: string;
    description: string;
    date: string;
    episode: NonNullable<NewsStructure["podcast"]>;
    categoryHref?: string;
}

function formatTime(time: number) {
    const seconds = Math.floor(time);
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export default function PodcastBannerDetail({title, description, date, episode, categoryHref}: PodcastBannerDetailProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [audioFailed, setAudioFailed] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [volume, setVolume] = useState(1);

    async function togglePlay() {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) {
            try {
                await audio.play();
            } catch (error) {
                if (!(error instanceof DOMException && error.name === "AbortError")) setAudioFailed(true);
            }
        } else {
            audio.pause();
        }
    }

    function seek(time: number) {
        const audio = audioRef.current;
        if (audio && duration > 0) {
            audio.currentTime = Math.min(duration, Math.max(0, time));
            setCurrentTime(audio.currentTime);
        }
    }

    function changeVolume(value: number) {
        if (audioRef.current) audioRef.current.volume = value;
        setVolume(value);
    }

    return (
        <article className="podcast-banner podcast-detail-banner">
            <div className="container podcast-detail-episode d-flex flex-wrap align-items-center">
                {episode.image && <img className="podcast-detail-image" src={episode.image} alt=""/>}
                <div className="podcast-detail-info">
                    <div className="podcast-detail-meta d-flex flex-wrap align-items-center">
                        {categoryHref ? (
                            <Link to={categoryHref} className="d-inline-flex align-items-center">{episode.category} <i className="fa-solid fa-angle-right"/></Link>
                        ) : episode.category}
                        {date && <span>{date}</span>}
                    </div>
                    <h1>{title}</h1>
                    {description && <p>{description}</p>}
                    {episode.audio && !audioFailed ? (
                        <div className="podcast-detail-player d-flex flex-wrap align-items-center">
                            <audio hidden ref={audioRef} crossOrigin="anonymous" preload="metadata" src={episode.audio}
                                   onDurationChange={event => {
                                       const value = event.currentTarget.duration;
                                       setDuration(Number.isFinite(value) ? value : 0);
                                   }}
                                   onTimeUpdate={event => setCurrentTime(event.currentTarget.currentTime)}
                                   onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
                                   onEnded={() => setPlaying(false)} onError={() => setAudioFailed(true)}/>
                            <div className="podcast-detail-transport d-flex align-items-center">
                                <button type="button" className="podcast-detail-skip d-grid" disabled={!duration}
                                        onClick={() => seek(currentTime - 10)} title="Lùi 10 giây">
                                    <i className="fa-solid fa-reply"/>
                                    <span>−10s</span>
                                </button>
                                <button type="button" className="podcast-detail-play d-grid rounded-circle" onClick={togglePlay}
                                        title={playing ? "Tạm dừng" : "Phát podcast"}>
                                    <i className={playing ? "fa-solid fa-pause" : "fa-solid fa-play"}/>
                                </button>
                                <button type="button" className="podcast-detail-skip d-grid" disabled={!duration}
                                        onClick={() => seek(currentTime + 10)} title="Tiến 10 giây">
                                    <i className="fa-solid fa-share"/>
                                    <span>+10s</span>
                                </button>
                            </div>
                            <div className="podcast-detail-progress d-flex align-items-center">
                                <span>{formatTime(currentTime)}</span>
                                <input type="range" min="0" max={duration || 1} step="any" value={Math.min(currentTime, duration)}
                                       disabled={!duration} title="Vị trí phát" onChange={event => seek(Number(event.currentTarget.value))}/>
                                <span>{formatTime(duration)}</span>
                            </div>
                            <div className="podcast-detail-volume d-flex align-items-center">
                                <i className="fa-solid fa-volume-high"/>
                                <input type="range" min="0" max="1" step="0.01" value={volume} title="Âm lượng"
                                       onChange={event => changeVolume(Number(event.currentTarget.value))}/>
                            </div>
                            <select defaultValue="1" title="Tốc độ phát" onChange={event => {
                                if (audioRef.current) audioRef.current.playbackRate = Number(event.currentTarget.value);
                            }}>
                                <option value="0.75">0.75×</option>
                                <option value="1">1×</option>
                                <option value="1.25">1.25×</option>
                                <option value="1.5">1.5×</option>
                                <option value="2">2×</option>
                            </select>
                        </div>
                    ) : <p className="mt-3">Audio của tập này hiện không khả dụng.</p>}
                </div>
            </div>
        </article>
    );
}
