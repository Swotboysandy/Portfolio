"use client";
import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
    const media = window.matchMedia(motionQuery);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => true);

    // Keep the page mounted when the OS preference changes.
    return (
        <>
            {!reduced && <ReactLenis root options={{ lerp: 0.2, smoothWheel: true, wheelMultiplier: 1 }} />}
            {children}
        </>
    );
}

export default SmoothScroll;
