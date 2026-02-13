"use client";

import { useState, useRef, useEffect } from "react";

function Header() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Initialize audio element
    useEffect(() => {
        audioRef.current = new Audio("/audio/our-song.mp3");
        audioRef.current.loop = true; // Loop the song
        
        // Cleanup: stop audio when component unmounts
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, []);

    const toggleAudio = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <header className="flex w-[98%] justify-between items-center bg-white/10 mt-4 h-14 rounded-full px-4">
            <div className="flex items-center">
                <span className="material-icons text-sm text-[#C6005C]">favorite</span>
                <span className="text-sm ml-4 text-white font-semibold mb-1">Our Love Moments</span>
            </div>
            <div className="flex items-center">
                <button 
                    onClick={toggleAudio}
                    className="flex-1 py-2 px-4 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg shadow-primary/30 transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                    <span className="material-icons text-sm text-white">
                        {isPlaying ? 'pause' : 'music_note'}
                    </span>
                    {isPlaying ? 'Pause Our Song' : 'Play Our Song'}
                </button>
            </div>
        </header>
    );
}

export default Header;