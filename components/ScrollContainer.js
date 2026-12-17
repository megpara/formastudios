
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Observer } from "gsap/dist/Observer";
import WorkSample from "./WorkSample";
import workSamples from "../data/workSamples";

gsap.registerPlugin(Observer);

const SLIDE_COPIES = 3;

export default function ScrollContainer({ enabled = true }) {
    const trackRef = useRef(null);
    const [slideKey, setSlideKey] = useState(0);

    useEffect(() => {
        if (!enabled) return;

        const track = trackRef.current;
        if (!track || !workSamples.length) return;

        const slides = gsap.utils.toArray(".horizontal-item", track);
        const slideCount = workSamples.length;

        let currentSlide = slideCount;
        let animating = false;

        const context = gsap.context(() => {
            gsap.set(track, {
                x: -slides[currentSlide].offsetLeft,
            });
        }, track);

        const goToSlide = (index) => {
            if (animating) return;

            currentSlide = index;
            animating = true;

            gsap.to(track, {
                x: -slides[currentSlide].offsetLeft,
                duration: 0.65,
                ease: "power2.inOut",

                onComplete: () => {
                    if (currentSlide >= slideCount * 2) {
                        currentSlide -= slideCount;
                    } else if (currentSlide < slideCount) {
                        currentSlide += slideCount;
                    }

                    gsap.set(track, {
                        x: -slides[currentSlide].offsetLeft,
                    });

                    setSlideKey((key) => key + 1);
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
            tolerance: 200,
            wheelSpeed: 0.5,
        });

        return () => {
            observer.kill();
            gsap.killTweensOf(track);
            context.revert();
        };
    }, [enabled]);

    return (
        <div className="w-full h-full overflow-hidden">
            <div ref={trackRef} className="flex w-full h-full">
                {Array.from({ length: SLIDE_COPIES }, (_, copy) =>
                    workSamples.map((sample) => (
                        <div
                            key={`${copy}-${sample.id}`}
                            className="horizontal-item w-full h-full shrink-0"
                        >
                            <WorkSample
                                sample={sample}
                                slideKey={slideKey}
                            />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
