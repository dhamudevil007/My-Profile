
(() => {
    "use strict";

    function initializeCinematicScroll() {
        const sections = document.querySelectorAll("section:not(#home)");

        if (!sections.length) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            sections.forEach(section => {
                section.classList.add("cinematic-pointer-target");
                let pointerFrame = null;
                let pointerX = 0;
                let pointerY = 0;

                section.addEventListener("pointermove", event => {
                    pointerX = event.clientX;
                    pointerY = event.clientY;

                    if (!pointerFrame) {
                        pointerFrame = window.requestAnimationFrame(() => {
                            const bounds = section.getBoundingClientRect();
                            section.style.setProperty(
                                "--cinematic-pointer-x",
                                `${pointerX - bounds.left}px`
                            );
                            section.style.setProperty(
                                "--cinematic-pointer-y",
                                `${pointerY - bounds.top}px`
                            );
                            section.classList.add("has-cinematic-pointer");
                            pointerFrame = null;
                        });
                    }
                }, { passive: true });

                section.addEventListener("pointerleave", () => {
                    section.classList.remove("has-cinematic-pointer");
                    if (pointerFrame) {
                        window.cancelAnimationFrame(pointerFrame);
                        pointerFrame = null;
                    }
                });
            });
        }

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
