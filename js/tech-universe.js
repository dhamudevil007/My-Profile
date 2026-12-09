
/* =========================================
   INTERACTIVE 3D TECH UNIVERSE
========================================= */

(() => {
    "use strict";

    function initializeTechUniverse() {

        const scene = document.getElementById("universeScene");
        const system = document.getElementById("universeSystem");

        if (!scene || !system) return;

        const planets = scene.querySelectorAll(".tech-planet");

        const title = document.getElementById("universeTechName");
        const description = document.getElementById("universeTechDescription");
        const infoTitle = scene.querySelector(".universe-info-title");

        // Technology planet click interaction
        planets.forEach(planet => {

            planet.setAttribute("tabindex", "0");
            planet.setAttribute("role", "button");

            planet.setAttribute(
                "aria-label",
                `${planet.dataset.tech}: ${planet.dataset.description}`
            );

            function selectPlanet() {

                planets.forEach(item => {
                    item.classList.remove("active");
                    item.setAttribute("aria-pressed", "false");
                });

                planet.classList.add("active");
                planet.setAttribute("aria-pressed", "true");

                title.textContent = planet.dataset.tech;
                description.textContent = planet.dataset.description;

                infoTitle.textContent = "TECHNOLOGY SELECTED";
            }

            planet.addEventListener("click", selectPlanet);

            planet.addEventListener("keydown", event => {

                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectPlanet();
                }

            });

        });

        // 3D mouse movement
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const touchDevice = window.matchMedia(
            "(hover: none)"
        ).matches;

        if (reducedMotion || touchDevice) return;

        let frame = null;

        scene.addEventListener("pointermove", event => {

            const rect = scene.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 12;
            const rotateX = (0.5 - y) * 8;

            if (frame) cancelAnimationFrame(frame);

            frame = requestAnimationFrame(() => {

                system.style.setProperty(
                    "--scene-rotate-x",
                    `${rotateX}deg`
                );

                system.style.setProperty(
                    "--scene-rotate-y",
                    `${rotateY}deg`
                );

            });

        });

        scene.addEventListener("pointerleave", () => {

            if (frame) cancelAnimationFrame(frame);

            system.style.setProperty("--scene-rotate-x", "0deg");
            system.style.setProperty("--scene-rotate-y", "0deg");

        });

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeTechUniverse,
            { once: true }
        );

    } else {

        initializeTechUniverse();

    }

})();
