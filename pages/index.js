
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

import Layout from "../components/Layout";
import ScrollContainer from "../components/ScrollContainer";
import Timestamp from "../components/Timestamp";
import Header from "../components/Header";

export default function Home() {
    const contentRef = useRef(null);
    const promptRef = useRef(null);
    const introBackgroundRef = useRef(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const background = introBackgroundRef.current;

        if (sessionStorage.getItem("introPlayed")) {
            setStarted(true);
            gsap.set(background, { display: "none", opacity: 0 });
            return;
        }
        const content = contentRef.current;
        const logo = content.querySelector(".site-logo");
        const prompt = promptRef.current;

        // Measure the logo at its natural size
        const destination = logo.getBoundingClientRect();

        // Initial logo scale
        const initialScale = 10;

        // Calculate centered position
        const centerX = window.innerWidth / 2 - (destination.left + destination.width / 2);
        const centerY = window.innerHeight / 2 - (destination.top + destination.height / 2);

        gsap.set(logo, {
            x: centerX,
            y: centerY,
            scale: initialScale,
            transformOrigin: "center center",
        });

        let started = false;

        const startIntro = () => {
            if (started) return;

            started = true;
            setStarted(true);
            sessionStorage.setItem("introPlayed", "true");

            const tl = gsap.timeline({
                onComplete: () => {
                    gsap.set(logo, { clearProps: "all" });
                    background.style.display = "none";
                },
            });

            // Fade out scroll prompt
            tl.to(prompt, {
                opacity: 0,
                duration: 0.3,
            }, 0);

            // Animate logo into header position
            tl.to(logo, {
                x: 0,
                y: 0,
                scale: 1,
                duration: 1.2,
                ease: "power3.inOut",
            }, 0);

            // Reveal slides by fading out background
            tl.to(background, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",
            }, 0.35);
        };

        const handleScroll = (e) => {
            if (e.deltaY > 0) startIntro();
        };

        window.addEventListener("wheel", handleScroll, {
            passive: true,
        });

        window.addEventListener("touchmove", startIntro, {
            passive: true,
        });

        return () => {
            window.removeEventListener("wheel", handleScroll);
            window.removeEventListener("touchmove", startIntro);
        };
    }, []);

    return (
        <Layout>
            <div
                ref={contentRef}
                className="fixed inset-0 p-8 flex flex-col"
            >
                {/* Intro background */}
                <div
                    ref={introBackgroundRef}
                    className="fixed inset-0 z-40 bg-white"
                />

                <Header />

                <div className="flex-1 min-h-0">
                    <ScrollContainer enabled={started} />
                </div>

                {/* Footer */}
                <div className="flex text-sm font-serif justify-between w-full">
                    <div className="flex flex-col">
                        <div className="font-display uppercase text-xs">
                            Contact
                        </div>
                        <div>Email</div>
                    </div>

                    <div className="flex flex-col">
                        <Timestamp />
                        <>Los Angeles, CA</>
                    </div>
                </div>
            </div>

            {/* Scroll prompt */}
            {!started && (
                <div
                    ref={promptRef}
                    className="fixed inset-0 z-50 pointer-events-none"
                >
                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-xs uppercase font-display text-[#3a3d4d]">
                        Scroll to explore.
                    </div>
                </div>
            )}
        </Layout>
    );
}
