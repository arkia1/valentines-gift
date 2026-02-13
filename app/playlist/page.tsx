"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";

// Placeholder data - Replace with actual assets later
const trackVideos = [
  "/videos/one.MOV", 
  "/videos/two.mp4", 
  "/videos/three.mp4",
  "/videos/four.mp4"
];
const albumArtPlaceholder = { src: "https://placehold.co/400x400/png?text=Album+Art" };

// Track 0 is the Intro (handled specially), Tracks 1-3 are songs
const tracks = [
  { id: 1, title: "Our Story Begins", artist: "Intro", duration: "Video", src: "" }, // Placeholder src for intro
  { id: 2, title: "DTMF", artist: "Bad Bunny", duration: "3:25", src: "/audio/dtmf.mp3" },
  { id: 3, title: "Can't Help Falling in Love", artist: "Elvis Presley", duration: "3:00", src: "/audio/cant-help-falling-in-love.mp3" },
  { id: 4, title: "No One Noticed", artist: "The Marías", duration: "4:12", src: "/audio/no-one-noticed.mp3" },
];

// const timelineEvents = [
//   { date: "Oct 2018", title: "First Met", description: "The day our paths crossed at the library.", icon: "local_library", active: true },
//   { date: "Dec 2018", title: "First Date", description: "Coffee and endless conversations.", icon: "coffee", active: true },
//   { date: "Feb 2019", title: "It's Official", description: "Asking the big question under the stars.", icon: "favorite", active: true },
//   { date: "Present", title: "Forever", description: "Building our future, one day at a time.", icon: "infinity", active: false },
// ];

export default function PlaylistPage() {
  const router = useRouter();
  
  // State
  const [isPlaying, setIsPlaying] = useState(false); // Controls both Audio and Video depending on mode
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0); // 0 = Intro, 1..3 = Songs
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState("0:00");
  const [currentTime, setCurrentTime] = useState("0:00");
  const [showLoveTooltip, setShowLoveTooltip] = useState(false);
  
  // Derived State
  const isIntro = currentTrackIndex === 0;
  
  // Refs
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentTrack = tracks[currentTrackIndex];

  // Handle Play/Pause for Audio
  // Handle Play/Pause
  const togglePlay = () => {
    const shouldPlay = !isPlaying;
    setIsPlaying(shouldPlay);

    // If Intro, control video
    if (isIntro && videoRef.current) {
      shouldPlay ? videoRef.current.play() : videoRef.current.pause();
    }
    
    // If Song, control audio (and background video follows)
    if (!isIntro) {
      if (audioRef.current) {
        shouldPlay ? audioRef.current.play() : audioRef.current.pause();
      }
      // Sync background video state
      if (videoRef.current) {
        shouldPlay ? videoRef.current.play() : videoRef.current.pause();
      }
    }
  };

  // Navigation handlers (defined early so they can be used in event handlers)
  const handleNext = () => {
    const nextIndex = currentTrackIndex + 1;
    if (nextIndex >= tracks.length) {
      // All tracks finished, stop playback
      setIsPlaying(false);
      // Stay on the last track
    } else {
      setCurrentTrackIndex(nextIndex);
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  // Logic when Video Ends
  const handleVideoEnded = () => {
    if (isIntro) {
      // Intro finished -> Go to next track (Song 1)
      handleNext();
    } else {
      // Background video finished -> Loop (handled by loop prop usually, but here manually if needed)
      // Actually, we can just let it loop via the 'loop' prop on the video tag, 
      // OR standard behavior involves looping background visuals.
      if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play();
      }
    }
  };
  
  // Logic when Audio Ends
  const handleAudioEnded = () => {
    // Only matters if not intro (intro audio is empty)
    if (!isIntro) {
      handleNext();
    }
  };







  // Progress Updates
  useEffect(() => {
    const updateProgress = () => {
      let current = 0;
      let total = 0;

      if (isIntro && videoRef.current) {
        current = videoRef.current.currentTime;
        total = videoRef.current.duration;
      } else if (!isIntro && audioRef.current) {
        current = audioRef.current.currentTime;
        total = audioRef.current.duration;
      }

      if (total > 0) {
        setProgress((current / total) * 100);
        setCurrentTime(formatTime(current));
        setDuration(formatTime(total));
      }
    };

    const interval = setInterval(updateProgress, 100); // Poll for smoother UI updates or use timeupdate
    return () => clearInterval(interval);
  }, [currentTrackIndex, isIntro]);

  // Sync Playback state on Track Change
  useEffect(() => {
    // CRITICAL: Stop audio completely when on intro track
    if (isIntro && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    // When track changes, if we are Auto-Playing (which we usually are after Next), trigger play
    // But we need to distinguish manual change vs auto next. 
    // Simplified: Always try to play if isPlaying is true.
    
    if (isPlaying) {
        const timeout = setTimeout(() => {
            if (isIntro && videoRef.current) {
              videoRef.current.play();
            }
            if (!isIntro) {
                if (audioRef.current) audioRef.current.play();
                if (videoRef.current) videoRef.current.play();
            }
        }, 100); // Small delay to allow source to load
        return () => clearTimeout(timeout);
    }
  }, [currentTrackIndex, isIntro]);

  const formatTime = (time: number) => {
    if(!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;

    if (isIntro && videoRef.current) {
        videoRef.current.currentTime = percentage * videoRef.current.duration;
    } else if (!isIntro && audioRef.current) {
        audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };
  
  const handleShuffle = () => {
      // Simple shuffle: pick a random track that isn't the current one
      let nextIndex = Math.floor(Math.random() * tracks.length);
      while (tracks.length > 1 && nextIndex === currentTrackIndex) {
          nextIndex = Math.floor(Math.random() * tracks.length);
      }
      setCurrentTrackIndex(nextIndex);
      setIsPlaying(true);
  };

  const handleSendLove = () => {
      setShowLoveTooltip(true);
      setTimeout(() => setShowLoveTooltip(false), 2000);
      // Optional: Add some logic here to "send love"
      console.log("Love sent!");
  }

  return (
    <PageTransition>
    <div className="min-h-screen bg-background-dark text-white font-sans selection:bg-primary/30 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/5 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
      </div>
      
      {/* Audio Element (Only used for non-intro tracks) */}
      <audio 
        ref={audioRef} 
        src={currentTrack.src} 
        onEnded={handleAudioEnded}
      />

      {/* Navbar */}
      <nav className="w-full px-6 py-4 flex justify-between items-center z-50 fixed top-0 left-0 bg-linear-to-b from-background-dark to-transparent pointer-events-none">
        <div className="flex items-center space-x-3 pointer-events-auto">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
            <Link href="/summary">
                <span className="material-icons text-xl cursor-pointer hover:scale-110 transition-transform">arrow_back</span>
            </Link>
          </div>
          <span className="font-bold text-lg tracking-tight text-white">Memory Lane</span>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-sm font-medium text-white/60 bg-white/5 px-4 py-2 rounded-full border border-white/5 pointer-events-auto">
          <span>A & P</span>
          <span className="text-primary">•</span>
          <span>Est. 2024</span>
        </div>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors pointer-events-auto text-white">
          <span className="material-icons">menu</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="grow flex flex-col md:flex-row items-stretch pt-24 pb-4 px-4 md:px-8 gap-6 min-h-screen md:h-screen md:max-h-screen overflow-y-auto md:overflow-hidden">
        
        {/* Left Section: Video & Timeline */}
        <div className="grow flex flex-col justify-start space-y-6 relative z-10 w-full md:w-2/3 h-full md:overflow-y-auto scrollbar-none">
          
          {/* Video Container */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black glow-effect group border border-white/5 shrink-0">
            {/* Background ambient glow helper */}
            <div className="absolute -inset-4 bg-primary/20 blur-3xl opacity-40 -z-10 rounded-full"></div>
            
            <video
                ref={videoRef}
                className="w-full h-full object-cover"
                src={trackVideos[currentTrackIndex] || trackVideos[0]} 
                autoPlay={isPlaying} // Auto-play if state says so
                playsInline
                muted={!isIntro} // Muted if not intro (background mode)
                loop={!isIntro} // Loop if background mode
                controls={false}
                onEnded={handleVideoEnded}
                onClick={togglePlay}
                key={`video-${currentTrackIndex}`} // Force re-render on track change
            />
            
            {/* Video Controls (Show for both modes now) */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex flex-col w-full space-y-3">
                

                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button onClick={togglePlay} className="text-white hover:text-primary transition-colors">
                        <span className="material-icons">{isPlaying ? 'pause' : 'play_arrow'}</span>
                    </button>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button className="text-white hover:text-primary transition-colors"><span className="material-icons">volume_up</span></button>
                  </div>
                </div>
              </div>
            </div>
            


          </div>

          {/* Heartbeat Timeline */}
          <div className="w-full shrink-0">
            {/* <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">Our Journey</h3>
              <div className="flex space-x-2">
                <button className="p-1 rounded-full hover:bg-white/5 text-white/60 hover:text-white"><span className="material-icons text-lg">chevron_left</span></button>
                <button className="p-1 rounded-full hover:bg-white/5 text-white/60 hover:text-white"><span className="material-icons text-lg">chevron_right</span></button>
              </div>
            </div> */}
            
            {/* <div className="flex space-x-6 overflow-x-auto scrollbar-none pb-4 snap-x">
              {timelineEvents.map((event, index) => (
                  <div 
                    key={index} 
                    className={`shrink-0 w-48 snap-start cursor-pointer group transition-opacity ${event.active ? '' : 'opacity-60 hover:opacity-100'}`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                        <div className={`w-3 h-3 rounded-full transition-colors ${event.active ? 'bg-primary ring-4 ring-primary/20' : 'bg-white/20 group-hover:bg-primary'}`}></div>
                        <span className={`text-xs font-bold transition-colors ${event.active ? 'text-primary' : 'text-white/40 group-hover:text-white'}`}>{event.date}</span>
                    </div>
                    <div className={`p-4 rounded-xl border transition-all ${event.active ? 'bg-primary/10 border-primary/20 group-hover:bg-primary/20' : 'bg-white/5 border-white/5 group-hover:bg-white/10'}`}>
                        <div className="flex items-center space-x-2 mb-1">
                        <span className={`material-icons text-sm transition-colors ${event.active ? 'text-primary' : 'text-white/40 group-hover:text-primary'}`}>{event.icon}</span>
                        <h4 className="font-bold text-sm">{event.title}</h4>
                        </div>
                        <p className="text-xs text-white/60 line-clamp-2">{event.description}</p>
                    </div>
                  </div>
              ))}
            </div> */}
          </div>
        </div>

        {/* Right Section: Tracklist Sidebar */}
        <div className="w-full md:w-80 lg:w-96 shrink-0 md:h-full md:overflow-hidden flex flex-col h-auto">
          <div className="glass-panel h-full w-full rounded-2xl p-6 flex flex-col relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            
            <div className="flex items-center justify-between mb-6 z-10">
              <h2 className="text-xl font-bold font-display text-white">Soundtrack</h2>
              <span className="text-xs font-medium px-2 py-1 rounded bg-white/10 text-white/60">{tracks.length} Tracks</span>
            </div>

            {/* Now Playing Card */}
            <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-primary/20 to-primary/5 border border-primary/20 p-4 mb-6 z-10 group shrink-0">
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden relative bg-black/50">
                   <img 
                        className="w-full h-full object-cover" 
                        alt="Album Art" 
                        src={albumArtPlaceholder.src} 
                   />
                  <div className={`absolute inset-0 bg-black/20 flex items-center justify-center ${isPlaying ? '' : 'hidden'}`}>
                    {/* Mini Visualizer */}
                    <div className="flex items-end space-x-[2px] h-4">
                      <div className="w-[3px] bar bg-white rounded-full animate-[bounce_1.2s_infinite_ease-in-out]"></div>
                      <div className="w-[3px] bar bg-white rounded-full animate-[bounce_1.2s_infinite_ease-in-out_0.1s]"></div>
                      <div className="w-[3px] bar bg-white rounded-full animate-[bounce_1.2s_infinite_ease-in-out_0.2s]"></div>
                      <div className="w-[3px] bar bg-white rounded-full animate-[bounce_1.2s_infinite_ease-in-out_0.3s]"></div>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-2 py-1 rounded-full">Now Playing</span>
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight mb-1">{currentTrack.title}</h3>
                <p className="text-sm text-white/60">{currentTrack.artist}</p>
              </div>
              
              {/* Scrub bar for song */}
              <div className="mt-4 w-full h-1 bg-black/20 rounded-full overflow-hidden cursor-pointer" onClick={handleSeek}>
                <div 
                    className="h-full bg-white/90 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                ></div>
              </div>
              
              {/* Controls inside current track card */}
              <div className="flex justify-between items-center mt-4 text-white/80">
                  <button onClick={handlePrev} className="hover:text-white"><span className="material-icons">skip_previous</span></button>
                  <button onClick={togglePlay} className="hover:text-white p-1 bg-white/10 rounded-full"><span className="material-icons">{isPlaying ? 'pause' : 'play_arrow'}</span></button>
                  <button onClick={handleNext} className="hover:text-white"><span className="material-icons">skip_next</span></button>
              </div>
            </div>

            {/* Up Next List */}
            <div className="grow overflow-y-auto space-y-2 pr-2 scrollbar-thin z-10">
              <h4 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Up Next</h4>
              
              {tracks.map((track, idx) => (
                  <div 
                    key={track.id}
                    onClick={() => { 
                       setCurrentTrackIndex(idx); 
                       setIsPlaying(true); 
                     }}
                    className={`flex items-center p-3 rounded-xl hover:bg-white/5 cursor-pointer group transition-colors ${idx === currentTrackIndex ? 'bg-white/10' : ''}`}
                  >
                    <span className={`text-xs font-mono w-6 ${idx === currentTrackIndex ? 'text-primary' : 'text-white/30'}`}>
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <div className="grow">
                        <h5 className={`text-sm font-medium transition-colors ${idx === currentTrackIndex ? 'text-primary' : 'text-white group-hover:text-primary'}`}>{track.title}</h5>
                        <p className="text-xs text-white/40">{track.artist}</p>
                    </div>
                    <span className="text-xs text-white/30">{track.duration}</span>
                  </div>
              ))}
            </div>

            {/* Footer of sidebar */}
            <div className="mt-4 pt-4 border-t border-white/5 z-10">
              <button 
                onClick={handleShuffle}
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-semibold transition-colors flex items-center justify-center space-x-2 text-white"
              >
                <span className="material-icons text-base">shuffle</span>
                <span>Shuffle Playlist</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button 
            onClick={handleSendLove}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-110 hover:shadow-primary/60 transition-all duration-300 group cursor-pointer"
        >
          <span className="material-icons text-2xl group-hover:animate-pulse">favorite</span>
        </button>
        <div className={`absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-medium text-white whitespace-nowrap transition-opacity pointer-events-none ${showLoveTooltip ? 'opacity-100' : 'opacity-0'}`}>
            Love Sent!
        </div>
      </div>
      
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .bar:nth-child(2) { animation-delay: -1.1s; }
        .bar:nth-child(3) { animation-delay: -1.0s; }
        .bar:nth-child(4) { animation-delay: -0.9s; }
      `}</style>
    </div>
    </PageTransition>
  );
}
