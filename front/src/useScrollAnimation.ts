import { useEffect } from "react";

export function useScrollAnimation() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    }
                });
            },
            { threshold: 0.2 }
        );

        const elements = document.querySelectorAll(
            ".fade-in, .slide-left, .slide-right"
        );
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);
}
