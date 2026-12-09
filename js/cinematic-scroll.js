
(() => {
    "use strict";

    function initializeCinematicScroll() {

        const sections = document.querySelectorAll(
            "section:not(#home)"
        );

        if (!sections.length) return;

        // Accessibility: disable animation if requested
        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            sections.forEach(section => {
                section.classList.add("is-visible");
            });
            return;
        }

        // Add cinematic reveal class
        sections.forEach(section => {
            section.classList.add("cinematic-reveal");
        });

        // Browser fallback
        if (!("IntersectionObserver" in window)) {
            sections.forEach(section => {
                section.classList.add("is-visible");
            });
            return;
        }

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "is-visible"
                        );

                        // Animate only once
                        observerInstance.unobserve(
                            entry.target
                        );
                    }

                });

            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -60px 0px"
            }
        );

        sections.forEach(section => {
            observer.observe(section);
        });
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
