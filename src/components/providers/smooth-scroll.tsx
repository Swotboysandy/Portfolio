"use client";
import { ReactLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
    const media = window.matchMedia(motionQuery);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => true);

    // Reset only the scroll controller on history or programmatic navigation.
    return (
        <>
            {!reduced && (
                <ReactLenis
                    key={pathname}
                    root
                    options={{ lerp: 0.2, smoothWheel: true, wheelMultiplier: 1, stopInertiaOnNavigate: true }}
                />
            )}
            {children}
        </>
    );
}

export default SmoothScroll;
