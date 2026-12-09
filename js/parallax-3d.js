
/* =========================================
   3D PARALLAX MOUSE MOVEMENT
========================================= */

(() => {
    "use strict";

    function initParallax() {

        const hero = document.querySelector("#home");

        if (!hero) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const touchDevice = window.matchMedia(
            "(hover: none)"
        ).matches;

        if (reducedMotion || touchDevice) return;

        const profileCard = hero.querySelector(".profile-card");
        const heroContent = hero.querySelector(".hero-content");

        // Add pointer glow
        const glow = document.createElement("div");
        glow.className = "parallax-pointer-glow";
        hero.prepend(glow);

        // Select existing floating elements
        const floatingElements = hero.querySelectorAll(
            ".floating-card, .particle-blob"
        );

        let animationFrame = null;

        function handleMouseMove(event) {

            const rect = hero.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const moveX = (x - 0.5) * 2;
            const moveY = (y - 0.5) * 2;

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }

            animationFrame = requestAnimationFrame(() => {

                // Pointer glow position
                glow.style.setProperty(
                    "--pointer-x",
                    `${x * 100}%`
                );

                glow.style.setProperty(
                    "--pointer-y",
                    `${y * 100}%`
                );

                // Hero content movement
                if (heroContent) {
                    heroContent.style.setProperty(
                        "--hero-x",
                        `${moveX * -8}px`
                    );

                    heroContent.style.setProperty(
                        "--hero-y",
                        `${moveY * -8}px`
                    );
                }

                // Profile card tilt
                if (profileCard) {

                    profileCard.style.setProperty(
                        "--rotate-y",
                        `${moveX * 9}deg`
                    );

                    profileCard.style.setProperty(
                        "--rotate-x",
                        `${moveY * -9}deg`
                    );
                }

                // Floating elements
                floatingElements.forEach((element, index) => {

                    const depth = 8 + (index * 5);

                    element.style.setProperty(
                        "--move-x",
                        `${moveX * depth}px`
                    );

                    element.style.setProperty(
                        "--move-y",
                        `${moveY * depth}px`
                    );

                });

            });
        }

        function resetParallax() {

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }

            if (heroContent) {
                heroContent.style.setProperty("--hero-x", "0px");
                heroContent.style.setProperty("--hero-y", "0px");
            }

            if (profileCard) {
                profileCard.style.setProperty("--rotate-x", "0deg");
                profileCard.style.setProperty("--rotate-y", "0deg");
            }

            floatingElements.forEach(element => {
                element.style.setProperty("--move-x", "0px");
                element.style.setProperty("--move-y", "0px");
            });

            glow.style.setProperty("--pointer-x", "50%");
            glow.style.setProperty("--pointer-y", "50%");
        }

        hero.addEventListener("pointermove", handleMouseMove);
        hero.addEventListener("pointerleave", resetParallax);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initParallax,
            { once: true }
        );

    } else {

        initParallax();

    }

})();
