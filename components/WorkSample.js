
import { useRef, useState } from "react";

const HOVER_DELAY = 200;

export default function WorkSample({ sample }) {
    const imageContainerRef = useRef(null);
    const videoRef = useRef(null);
    const buttonRef = useRef(null);
    const hoverTimeoutRef = useRef(null);

    const [isHovering, setIsHovering] = useState(false);

    // Position button relative to image container
    const updateCursorPosition = (e) => {
        const rect = imageContainerRef.current.getBoundingClientRect();

        if (buttonRef.current) {
            buttonRef.current.style.left = `${e.clientX - rect.left}px`;
            buttonRef.current.style.top = `${e.clientY - rect.top}px`;
        }
    };

    // Show video and button after hover delay
    const handleMouseEnter = (e) => {
        clearTimeout(hoverTimeoutRef.current);

        updateCursorPosition(e);

        const video = videoRef.current;

        if (video) {
            video.currentTime = 0;
            video.play().catch(() => {});
        }

        hoverTimeoutRef.current = setTimeout(() => {
            setIsHovering(true);
        }, HOVER_DELAY);
    };

    const handleMouseLeave = () => {
        clearTimeout(hoverTimeoutRef.current);
        setIsHovering(false);

        const video = videoRef.current;

        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    };

    return (
        <div className="w-full h-full flex items-center justify-center">

            <div className="w-3/4 xl:w-1/2 grid grid-cols-12 gap-6 items-center">

                {/* Project image and video preview */}
                <div
                    ref={imageContainerRef}
                    className="col-span-8 relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onMouseMove={updateCursorPosition}
                >
                    <div className="relative overflow-hidden group">
                        <img
                            src={sample.image}
                            alt={sample.title}
                            draggable="false"
                            className="w-full aspect-[4/3] object-cover object-top"
                        />
                            {sample.previewVideo && (
                                <video
                                    ref={videoRef}
                                    src={sample.previewVideo}
                                    muted
                                    playsInline
                                    loop
                                    preload="none"
                                    className="absolute w-[65%] h-[75%] object-cover
                                        top-1/2 left-1/2
                                        -translate-x-1/2 -translate-y-1/2
                                        opacity-0 scale-95
                                        group-hover:opacity-100 group-hover:scale-100
                                        transition-all duration-500
                                        pointer-events-none"
                                />
                            )}
                            {sample.link && (
                                <a
                                    ref={buttonRef}
                                    href={sample.link}
                                    target="_blank"
                                    className={`absolute z-50 pointer-events-auto
                                        -translate-x-1/2 -translate-y-1/2
                                        bg-white text-black text-xs px-4 py-3
                                        whitespace-nowrap
                                        transition-opacity
                                        ${isHovering
                                            ? "opacity-100 duration-500 delay-300"
                                            : "opacity-0 duration-100 delay-0"}`}
                                    style={{
                                        left: 0,
                                        top: 0,
                                    }}
                                >
                                    Visit site ↗
                                </a>
                            )}
                    </div>                    
                </div>

                {/* Project information */}
                <div className="col-span-4 flex flex-col justify-between h-[60%]">
                    <div className="flex flex-col gap-4">
                        <div className="text-sm font-serif">
                            {sample.number}
                        </div>

                        <h2 className="text-2xl font-display">
                            {sample.title}
                        </h2>

                        <p className="text-[0.95rem] font-serif">
                            {sample.description}
                        </p>
                    </div>

                    <span className="text-xs w-fit py-1 uppercase text-right w-full font-bold">
                        {sample.category}
                    </span>
                </div>

            </div>
        </div>
    );
}
