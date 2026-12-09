
/* 3D PROJECT CARD MOUSE INTERACTION */

(() => {
    "use strict";

    function initProjectShowcase() {

        const cards = document.querySelectorAll(
            "#projectsContainer .project-card"
        );

        if (!cards.length) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const touchDevice = window.matchMedia(
            "(hover: none)"
        ).matches;

        cards.forEach(card => {

            if (reducedMotion || touchDevice) return;

            let frameId;

            card.addEventListener("pointermove", event => {

                if (event.pointerType === "touch") return;

                const rect = card.getBoundingClientRect();

                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;

                const rotateY = (x - 0.5) * 13;
                const rotateX = (0.5 - y) * 11;

                cancelAnimationFrame(frameId);

                frameId = requestAnimationFrame(() => {

                    card.style.setProperty(
                        "--card-rx",
                        `${rotateX}deg`
                    );

                    card.style.setProperty(
                        "--card-ry",
                        `${rotateY}deg`
                    );

                    card.style.setProperty(
                        "--shine-x",
                        `${x * 100}%`
                    );

                    card.style.setProperty(
                        "--shine-y",
                        `${y * 100}%`
                    );

                });

            });

            card.addEventListener("pointerleave", () => {

                cancelAnimationFrame(frameId);

                card.style.setProperty("--card-rx", "0deg");
                card.style.setProperty("--card-ry", "0deg");
                card.style.setProperty("--shine-x", "50%");
                card.style.setProperty("--shine-y", "50%");

            });

        });

    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initProjectShowcase,
            { once: true }
        );
    } else {
        initProjectShowcase();
    }

})();
