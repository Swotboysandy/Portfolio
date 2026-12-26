"use client";
import { ReactNode, useEffect, useRef } from "react";

interface FadeContentProps {
    children: ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
    direction?: "up" | "down" | "left" | "right";
}

const OFFSET = {
    up: "translateY(20px)",
    down: "translateY(-20px)",
    left: "translateX(20px)",
    right: "translateX(-20px)",
} as const;

const FadeContent = ({
    children,
    delay = 0,
    duration = 500,
    className = "",
    direction = "up",
}: FadeContentProps) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        // Server HTML stays readable. Only animate content still below the fold.
        if (!el || !el.animate || typeof IntersectionObserver === "undefined" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            el.getBoundingClientRect().top < window.innerHeight) return;

        const entrance = el.animate(
            [{ opacity: 0, transform: OFFSET[direction] }, { opacity: 1, transform: "none" }],
            { duration, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        );
        entrance.pause();
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                observer.disconnect();
                entrance.play();
            }
        }, { rootMargin: "0px 0px -10% 0px" });
        observer.observe(el);
        return () => {
            observer.disconnect();
            entrance.cancel();
        };
    }, [delay, direction, duration]);

    return (
        <div ref={ref} className={`fade-content ${className}`}>
            {children}
        </div>
    );
};

export default FadeContent;
