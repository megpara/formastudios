
import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { gsap } from "gsap";

export default function PageTransition({ children }) {
    const pageRef = useRef(null);
    const router = useRouter();

    useEffect(() => {
        gsap.fromTo(
            pageRef.current,
            { opacity: 0 },
            {
                opacity: 1,
                duration: 0.5,
                ease: "power2.out",
            }
        );
    }, [router.asPath]);

    return (
        <div ref={pageRef}>
            {children}
        </div>
    );
}
