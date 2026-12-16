
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Observer } from "gsap/dist/Observer";

gsap.registerPlugin(Observer);

export default function ScrollContainer() {
    const containerRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const track = trackRef.current;
        const slides = gsap.utils.toArray(".horizontal-item", track);

        const slideCount = 5;
        let currentSlide = slideCount;
        let animating = false;

        // Start on the middle set of slides
        gsap.set(track, {
            x: -slides[currentSlide].offsetLeft,
        });

        const goToSlide = (index) => {
            if (animating) return;

            currentSlide = index;
            animating = true;

            gsap.to(track, {
                x: -slides[currentSlide].offsetLeft,
                duration: 0.65,
                ease: "power2.inOut",
                onComplete: () => {
                    // Reset to the equivalent slide in the middle set
                    if (currentSlide >= slideCount * 2) {
                        currentSlide -= slideCount;
                        gsap.set(track, {
                            x: -slides[currentSlide].offsetLeft,
                        });
                    } else if (currentSlide < slideCount) {
                        currentSlide += slideCount;
                        gsap.set(track, {
                            x: -slides[currentSlide].offsetLeft,
                        });
                    }

                    animating = false;
                },
            });
        };

        const observer = Observer.create({
            target: window,
            type: "wheel,touch",
            preventDefault: true,
            onDown: () => goToSlide(currentSlide + 1),
            onUp: () => goToSlide(currentSlide - 1),
            tolerance: 50,
        });

        return () => {
            observer.kill();
            gsap.killTweensOf(track);
        };
    }, []);

    const numbers = [1, 2, 3, 4, 5];

    return (
        <div ref={containerRef} className="w-full h-full overflow-hidden">
            <div ref={trackRef} className="flex w-full h-full">
                {[0, 1, 2].map((copy) =>
                    numbers.map((number) => (
                        <div
                            key={`${copy}-${number}`}
                            className="horizontal-item w-full h-full shrink-0 flex items-center justify-center"
                        >
                            <div className="sample-number">
                                {String(number).padStart(2, "0")}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
