"use client";

import Header from "@/components/Header";
import PhotoCard from "@/components/PhotoCard";
import PageTransition from "@/components/PageTransition";
import { useRouter } from "next/navigation";

import ONE from "@/assets/gridViewPhotos/photo-one.jpg"
import TWO from "@/assets/gridViewPhotos/photo-two.jpg"
import THREE from "@/assets/gridViewPhotos/photo-three.jpg"
import FOUR from "@/assets/gridViewPhotos/photo-four.jpg"
import FIVE from "@/assets/gridViewPhotos/photo-five.jpg"
import SIX from "@/assets/gridViewPhotos/photo-six.jpg"
import SEVEN from "@/assets/gridViewPhotos/photo-seven.jpg"
import EIGHT from "@/assets/gridViewPhotos/photo-eight.jpg"
import NINE from "@/assets/gridViewPhotos/photo-nine.jpg"

function Summary() {
    const router = useRouter();

    const handleClick = () => {
        router.replace("/flash-cards")
    }
    return (
        <PageTransition>
        <div className="flex flex-col items-center w-full min-h-screen bg-background-dark overflow-y-auto pb-20">
            <div className="w-full flex justify-center sticky top-0 z-50 pt-4">
                <Header />
            </div>
            <div className="flex w-full h-auto mt-20 items-center justify-center flex-col gap-5 px-4 text-center">
                <h1 className="text-primary font-bold text-3xl md:text-5xl">
                    "I didn't plan on loving you this much"
                </h1>
                <h1 className="text-white font-bold text-3xl md:text-5xl">
                    "But here we are."
                </h1>
                <div className="flex flex-col items-center text-gray-300 text-lg">
                    <p>A collections of moments that turned into</p>
                    <p>memories, and Memories that turned into</p>
                    <p>Love.</p>
                </div>

                <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-start mt-24 gap-10 px-4">
                    <div className="w-full md:w-1/3 flex flex-col gap-3 sticky top-32">
                        <h1 className="text-white font-bold text-4xl md:text-5xl">Our Scrapbook</h1>
                        <p className="text-gray-300 text-lg">A collection of our favorite moments</p>
                        <div className="flex flex-col gap-2 mt-24">
                        <p className="text-gray-500 text-lg">Whenever I'm alone with you</p>
                        <p className="text-primary text-lg">You make me feel like I am young again</p>
                        <p className="text-gray-500 text-lg">Whenever I'm alone with you</p>
                        <p className="text-primary text-lg">You make me feel like I am fun again</p>
                        <p className="text-gray-500 text-lg">However far away</p>
                        <p className="text-primary text-lg">I will always love you</p>
                        <p className="text-gray-500 text-lg">However long I stay</p>
                        <p className="text-primary text-lg">I will always love you</p>
                        <p className="text-gray-500 text-lg">Whatever words I say</p>
                        <p className="text-primary text-lg">I will always love you</p>
                        <p className="text-gray-500 text-lg">I will always love you</p>
                        </div>    
                       
                    </div>
                    <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-4">
                        <PhotoCard image={ONE} />
                        <PhotoCard image={TWO} />
                        <PhotoCard image={THREE} />
                        <PhotoCard image={FOUR} />
                        <PhotoCard image={FIVE} />
                        <PhotoCard image={SIX} />
                        <PhotoCard image={SEVEN} />
                        <PhotoCard image={EIGHT} />
                        <PhotoCard image={NINE} />
                    </div>
                </div>
                <div className="flex flex-col w-full mt-30 justify-center items-center gap-5">
                    <h1 className="text-gray-300 font-bold text-3xl">There Are Infinite Reasons Why I Love You</h1>
                    <h1 className="text-gray-300 font-bold text-2xl">I Just Can't List Them All</h1>
                    <h1 className="text-gray-300 font-bold text-xl">But I'll Try</h1>
                    
                    <button onClick={handleClick} className="max-w-[350px] py-4 px-8 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg shadow-primary/30 transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer">Click Me For Another Surprise</button>
                </div>

            </div>
        </div>
        </PageTransition>
    );
}

export default Summary;