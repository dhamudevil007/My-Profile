
(() => {
    "use strict";

    function initializeCinematicScroll() {
        const sections = document.querySelectorAll("section:not(#home)");

        if (!sections.length) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion || !("IntersectionObserver" in window)) {
            sections.forEach(section => {
                section.classList.add("cinematic-reveal", "is-visible");
            });
            return;
        }

        sections.forEach(section => {
            section.classList.add("cinematic-reveal");
        });

        const observer = new IntersectionObserver((entries, observerInstance) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observerInstance.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -60px 0px"
        });

        sections.forEach(section => observer.observe(section));
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeCinematicScroll,
            { once: true }
        );
    } else {
        initializeCinematicScroll();
    }
})();
