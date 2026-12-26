"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
    const media = window.matchMedia(motionQuery);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => true);

    useEffect(() => {
        if (reduced) return;
        const lenis = new Lenis({
            autoRaf: false,
            lerp: 0.2,
            smoothWheel: true,
            wheelMultiplier: 1,
            stopInertiaOnNavigate: true,
        });
        let frame: number | null = null;
        const advance = (time: number) => {
            lenis.raf(Math.max(time, lenis.time));
            frame = lenis.isScrolling === "smooth" ? requestAnimationFrame(advance) : null;
        };
        // Listen after Lenis so native and ignored gestures never start the loop.
        const wake = () => {
            if (frame !== null || lenis.isScrolling !== "smooth") return;
            lenis.time = performance.now();
            frame = requestAnimationFrame(advance);
        };
        window.addEventListener("wheel", wake, { passive: true });
        return () => {
            window.removeEventListener("wheel", wake);
            if (frame !== null) cancelAnimationFrame(frame);
            lenis.destroy();
        };
    }, [pathname, reduced]);

    return children;
}

export default SmoothScroll;
