"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageTransition from "@/components/PageTransition";

function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const router = useRouter();

  // In a real app, you'd use a useRef for the audio element and play/pause it.
  // For now, we'll just toggle the visual state.
  const toggleAudio = () => setIsAudioPlaying(!isAudioPlaying);
  const openEnvelope = () => setIsOpen(true);
  const onYesClick = () => {
    router.push("/summary");
  }

  return (
    <PageTransition>
    <main className="bg-background-light dark:bg-background-dark font-display text-white overflow-hidden h-screen w-full relative">
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Mesh */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary/10 blur-[100px] rounded-full"></div>
        {/* Floating Hearts */}
        <span className="material-icons absolute text-primary/30 text-4xl top-[15%] left-[10%] animate-float" style={{ animationDelay: "0s" }}>favorite</span>
        <span className="material-icons absolute text-primary/20 text-2xl top-[65%] left-[5%] animate-float" style={{ animationDelay: "2s" }}>favorite</span>
        <span className="material-icons absolute text-primary/40 text-5xl top-[25%] right-[15%] animate-float" style={{ animationDelay: "1s" }}>favorite_border</span>
        <span className="material-icons absolute text-primary/20 text-3xl bottom-[15%] right-[25%] animate-float" style={{ animationDelay: "3s" }}>favorite</span>
        <span className="material-icons absolute text-primary/30 text-xl top-[5%] right-[45%] animate-float" style={{ animationDelay: "1.5s" }}>star</span>
        <span className="material-icons absolute text-primary/30 text-xl bottom-[10%] left-[35%] animate-float" style={{ animationDelay: "2.5s" }}>star</span>
      </div>

      {/* Controls */}
      <div className="absolute top-6 right-6 z-50 flex gap-4">
        <button 
          onClick={toggleAudio}
          className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-primary/20 transition-colors group cursor-pointer"
        >
          <span className="material-icons text-white/70 group-hover:text-primary transition-colors">
            {isAudioPlaying ? "music_note" : "music_off"}
          </span>
        </button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4">
        {/* Header Text */}
        <div className="text-center mb-12 animate-float">
          <h2 className="font-script text-3xl md:text-5xl text-primary/80 mb-2 drop-shadow-lg">A Special Surprise</h2>
          <p className="text-white/60 font-medium tracking-wide uppercase text-sm">For Your Eyes Only</p>
        </div>

        {/* Envelope Container */}
        <div className="envelope-container relative w-full max-w-lg aspect-[4/3] perspective-1000 group">
          {/* Hidden Gift Card (Revealed on Open) */}
          <div 
            className={`envelope-card absolute inset-x-4 top-4 bottom-0 bg-white dark:bg-[#fdfbf7] rounded-lg shadow-xl flex flex-col items-center text-center p-8 transition-transform duration-600 ease-in-out ${
              isOpen ? "-translate-y-[120px] z-[30]" : "translate-y-0 z-[5]"
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="material-icons text-3xl text-primary">favorite</span>
            </div>
            <h3 className="font-script text-3xl text-background-dark mb-4">Would you be my Valentine?</h3>
            <p className="text-background-dark/70 text-sm leading-relaxed mb-6 font-medium">
              Please say yes! It would make me the happiest person in the world.
            </p>
            <div className="flex gap-4 w-full">
              <button onClick={onYesClick} className="flex-1 py-3 bg-black hover:bg-black/80 text-white rounded-full font-bold shadow-lg shadow-black/30 transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer">
                <span>Yes!</span>
                <span className="material-icons text-sm">favorite</span>
              </button>
              <button onClick={onYesClick} className="flex-1 py-3 bg-primary hover:bg-primary-dark text-white rounded-full font-bold shadow-lg shadow-primary/30 transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer">
                <span>Yes But In Red!</span>
                <span className="material-icons text-sm">favorite</span>
              </button>
            </div>
          </div>

          {/* Envelope Body (Back) */}
          <div className="absolute inset-0 bg-[#361620] rounded-lg shadow-2xl z-[1] border-2 border-[#4a1e2b]"></div>

          {/* Envelope Flap */}
          <div 
            className={`envelope-flap absolute top-0 left-0 right-0 h-[60%] origin-top z-20 pointer-events-none transition-all duration-600 ease-in-out ${
              isOpen ? "rotate-x-180 z-0" : "rotate-x-0"
            }`}
            style={{ transform: isOpen ? "rotateX(180deg)" : "rotateX(0deg)" }}
          >
            <svg className="w-full h-full drop-shadow-xl" preserveAspectRatio="none" viewBox="0 0 100 60">
              <path d="M0 0 L50 55 L100 0 Z" fill="#441b28" stroke="#5c2436" strokeWidth="1"></path>
            </svg>
          </div>

          {/* Envelope Pockets */}
          <div className="absolute bottom-0 inset-x-0 h-full z-10 pointer-events-none">
            <svg className="w-full h-full absolute bottom-0" preserveAspectRatio="none" viewBox="0 0 100 75">
              <path d="M0 0 L50 40 L0 75 Z" fill="#3d1824"></path>
              <path d="M100 0 L50 40 L100 75 Z" fill="#3d1824"></path>
              <path d="M0 75 L50 35 L100 75 Z" fill="#4a1e2b" stroke="#5c2436" strokeWidth="1"></path>
            </svg>
          </div>

          {/* Wax Seal Button */}
          <button 
            onClick={openEnvelope}
            className={`wax-seal absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer group hover:scale-110 transition-all duration-300 ${
              isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            aria-label="Open Envelope"
          >
            <div className="relative w-24 h-24">
              {/* Seal Animation Rings */}
              <div className="absolute inset-0 rounded-full bg-primary animate-pulse-glow opacity-50"></div>
              {/* Seal Body */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[#ff5c85] to-[#c2103b] shadow-lg flex items-center justify-center border-4 border-[#a31536]">
                <div className="w-full h-full rounded-full border border-white/20 flex items-center justify-center">
                  <div className="text-center transform rotate-[-10deg]">
                    <span className="block font-script text-white text-lg drop-shadow-md leading-none pt-1">Open</span>
                    <span className="block font-script text-white text-lg drop-shadow-md leading-none">Me</span>
                  </div>
                </div>
              </div>
              {/* Sparkle decorations */}
              <span className="material-icons absolute -top-2 -right-2 text-yellow-300 text-xl animate-bounce-subtle drop-shadow-md">auto_awesome</span>
            </div>
          </button>
        </div>

        <p className="mt-16 text-white/30 text-sm font-medium">
          Tap the seal to open your surprise
        </p>
      </div>

      {/* Footer Note */}
      <div className="absolute bottom-4 w-full text-center">
        <p className="text-xs text-white/20 flex items-center justify-center gap-1">
          Made with <span className="material-icons text-[10px] text-primary">favorite</span> by Your Secret Admirer
        </p>
      </div>
    </main>
    </PageTransition>
  );
}

export default Home;