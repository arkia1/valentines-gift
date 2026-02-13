"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ReasonCard from "@/components/ReasonCard"; // [NEW]
import ProgressBar from "@/components/ProgressBar"; // [NEW]
import PageTransition from "@/components/PageTransition";

import ONE from "@/assets/flashCardPhotos/one.jpg";
import TWO from "@/assets/flashCardPhotos/two.jpg";
import THREE from "@/assets/flashCardPhotos/three.jpg";
import FOUR from "@/assets/flashCardPhotos/four.jpg";
import FIVE from "@/assets/flashCardPhotos/five.jpg";
import SIX from "@/assets/flashCardPhotos/six.jpg";
import SEVEN from "@/assets/flashCardPhotos/seven.jpg";

// Dummy Data
const reasons = [
  {
    title: "Reason #1",
    description: "You make me laugh in ways no one else can  even on my hardest days, you turn my silence into smiles.",
    image: ONE,
    number: 1,
    highlight: "laugh"
  },
  {
    title: "Reason #2",
    description: "With you, I don't feel half  I feel whole. Like two missing pieces finally finding where they belong.",
    image: TWO,
    number: 2,
    highlight: "Feel Complete"
  },
  {
    title: "Reason #3",
    description: "When I think about my future, it's never just me it's us. Every plan, every dream, every \"one day\" has you in it.",
    image: THREE,
    number: 3,
    highlight: "See My Future With You"
    },
    {
    title: "Reason #4",
    description: "Everything feels safe with you  my thoughts, my fears, my dreams. With you, I never have to pretend.",
    image: FOUR,
    number: 4,
    highlight: "Feel Safe With You"
    },
    {
    title: "Reason #5",
    description: "With you, love doesn't feel complicated or heavy  it feels natural, effortless, and exactly how it's supposed to be.",
    image: FIVE,
    number: 5,
    highlight: "How Easy Love Can Be"
    },
    {
    title: "Reason #6",
    description: "You bring my inner child back to life  the playful, fearless, happiest version of me only exists when I'm with you.",
    image: SIX,
    number: 6,
    highlight: "Feel Like A Child Again"
    },
    {
    title: "Reason #7",
    description: "Sometimes you understand me without a single word. One look, and you already know what my heart is trying to say.",
    image: SEVEN,
    number: 7,
    highlight: "Feel Understood Without Words   "
    },
];

export default function FlashCards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();

  const nextCard = () => {
    if (currentIndex < reasons.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
        // Option to navigate to next page or loop
        router.push("/playlist");
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const currentReason = reasons[currentIndex];

  return (
    <PageTransition>
    <div className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-white font-display min-h-screen overflow-hidden flex flex-col relative transition-colors duration-300">
      {/* Ambient Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img 
          alt="background" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-20 blur-xl scale-110" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDndC0Xu8zJsIfXCYiMAhd9vu9oqcrx6YgOCbQmeHHj0AqyGN0ZS-POm0Lb3qnnMkUYS8sd3KG-NrrtXzoj3nqzZRaqH6MxnrwduY_vr1bJSs4NwxDtvwnUQKMzUZlC3Vk4r5OGG9yFB7tIHS8ysXUl4jBF8DH6sZiL53OQhTbXTyexKm1gtO__Qfyo3JRI1eikH62bH4fouYGnNgO0dgOawXr1RwGnFm5ykgB1ju8xqG6eWCeV5PspcwDCyB5hXZrn1r210iQG3TD"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark/80 via-background-dark/50 to-background-dark/90"></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Header */}
      <header className="relative z-20 w-full px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
            <span className="material-icons text-xl">favorite</span>
          </div>
          <span className="text-lg font-semibold tracking-wide text-white/90">For My Valentine</span>
        </div>
        <button className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/70 hover:text-primary transition-colors hover:bg-white/5 cursor-pointer">
          <span className="material-icons">music_note</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow relative z-10 flex flex-col items-center justify-center px-4 w-full max-w-7xl mx-auto">
        <div className="relative w-full max-w-4xl mx-auto flex items-center justify-center gap-4 md:gap-12">
          
          {/* Previous Button */}
          <button 
            onClick={prevCard}
            disabled={currentIndex === 0}
            className={`hidden md:flex group relative w-16 h-16 rounded-full glass-panel items-center justify-center text-white transition-all hover:scale-110 hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-colors"></div>
            <span className="material-icons text-3xl group-hover:text-primary transition-colors">arrow_back</span>
          </button>

          {/* Card Container */}
          <div className="relative perspective-1000 w-full max-w-md">
            {/* Decorative blur */}
            <div className="absolute -inset-4 bg-primary/30 blur-2xl rounded-full opacity-50"></div>
            
            {/* Main Card */}
            <ReasonCard reason={currentReason} />

            {/* Stacked cards effect */}
            <div className="absolute top-4 left-4 right-4 bottom-0 bg-white/5 dark:bg-white/5 rounded-[2rem] -z-10 transform scale-95 translate-y-4 border border-white/5"></div>
            <div className="absolute top-8 left-8 right-8 bottom-0 bg-white/5 dark:bg-white/5 rounded-[2rem] -z-20 transform scale-90 translate-y-8 border border-white/5"></div>

            {/* Mobile Navigation */}
            <div className="flex md:hidden items-center justify-between w-full mt-8 pt-4 border-t border-gray-100 dark:border-white/5">
              <button 
                onClick={prevCard}
                disabled={currentIndex === 0}
                className={`p-3 rounded-full text-gray-400 hover:text-primary transition-colors ${currentIndex === 0 ? 'opacity-50' : ''}`}
              >
                <span className="material-icons">arrow_back</span>
              </button>
              <button 
                onClick={nextCard}
                className="p-3 rounded-full bg-primary text-white shadow-lg shadow-primary/30"
              >
                <span className="material-icons">favorite</span>
              </button>
            </div>
          </div>

          {/* Next Button */}
          <button 
            onClick={nextCard}
            className="hidden md:flex group relative w-16 h-16 rounded-full bg-primary shadow-lg shadow-primary/40 items-center justify-center text-white transition-all hover:scale-110 hover:shadow-primary/60 focus:outline-none focus:ring-4 focus:ring-primary/30 cursor-pointer"
          >
            <span className="material-icons text-3xl animate-pulse">favorite</span>
          </button>

        </div>
      </main>

      {/* Footer Controls */}
      <footer className="relative z-20 w-full py-8 px-6 flex flex-col items-center gap-4">
        <ProgressBar current={currentIndex} total={reasons.length} />
        <p className="text-xs text-gray-400 dark:text-white/30 font-light mt-2">
            Made with love for you
        </p>
      </footer>
    </div>
    </PageTransition>
  );
}