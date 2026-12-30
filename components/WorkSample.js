
import { useRef, useState, useEffect } from "react";

const HOVER_DELAY = 200;

export default function WorkSample({ sample, slideKey, variant = "default" }) {
    const imageContainerRef = useRef(null);
    const videoRef = useRef(null);
    const buttonRef = useRef(null);
    const hoverTimeoutRef = useRef(null);
    const mousePositionRef = useRef({ x: 0, y: 0 });

    const [isHovering, setIsHovering] = useState(false);

    const updateCursorPosition = (e) => {
        mousePositionRef.current = {
            x: e.clientX,
            y: e.clientY,
        };

        positionButton();
    };

    const positionButton = () => {
        const rect = imageContainerRef.current?.getBoundingClientRect();
        if (!rect || !buttonRef.current) return;

        buttonRef.current.style.left =
            `${mousePositionRef.current.x - rect.left}px`;

        buttonRef.current.style.top =
            `${mousePositionRef.current.y - rect.top}px`;
    };

    useEffect(() => {
        if (isHovering) positionButton();
    }, [slideKey, isHovering]);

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

    const image = (
        <div
            ref={imageContainerRef}
            className="relative w-full"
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
                        rel="noopener noreferrer"
                        className={`absolute z-25 pointer-events-auto
                            -translate-x-1/2 -translate-y-1/2
                            bg-white text-black text-xs px-4 py-3
                            whitespace-nowrap
                            transition-opacity
                            ${isHovering
                                ? "opacity-100 duration-500 delay-300"
                                : "opacity-0 duration-100 delay-0"}`}
                        style={{ left: 0, top: 0 }}
                    >
                        Visit site ↗
                    </a>
                )}
            </div>
        </div>
    );

    // Compact card layout for the Services page
    if (variant === "card") {
        return (
            <div className="w-full flex flex-col gap-3">
                {image}

                <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-display">
                        {sample.title}
                    </h3>

                    <span className="text-xs uppercase font-bold">
                        {sample.category}
                    </span>
                </div>
            </div>
        );
    }

    // Original homepage layout
    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="w-3/4 xl:w-1/2 grid grid-cols-12 gap-6 items-center">
                <div className="col-span-8">
                    {image}
                </div>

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

                    <span className="text-xs uppercase text-right w-full font-bold">
                        {sample.category}
                    </span>
                </div>
            </div>
        </div>
    );
}
