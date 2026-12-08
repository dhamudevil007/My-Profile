/* =========================================================
   DHAMU.DEV - STAGGERED PARTICLE BLOB
   Requires Anime.js 3.2.2 to be loaded before this file.
========================================================= */
(() => {
    "use strict";

    const initParticleBlob = () => {
        const hero = document.querySelector(".hero");
        const blob = document.getElementById("particleBlob");
        const field = document.getElementById("particleField");

        if (!hero || !blob || !field) return;

        // Prevent duplicate initialization if the script is included twice.
        if (field.dataset.initialized === "true") return;
        field.dataset.initialized = "true";

        const animeApi = window.anime;
        const reduceMotion = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const isMobile = window.matchMedia &&
            window.matchMedia("(max-width: 768px)").matches;

        const particleCount = isMobile ? 65 : 125;
        const particles = [];
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement("span");
            const angle = Math.random() * Math.PI * 2;

            // Concentrate particles into a soft spherical cloud.
            const radius = 35 + Math.random() * 125;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius * 0.82;
            const size = 2 + Math.random() * 3.5;
            const colorClass = Math.random() > 0.68 ? "blue" : "purple";

            particle.className = `blob-particle ${colorClass}`;
            particle.style.setProperty("--particle-size", `${size}px`);
            particle.dataset.baseX = x.toFixed(2);
            particle.dataset.baseY = y.toFixed(2);
            particle.style.transform = `translate(${x}px, ${y}px) scale(0.25)`;

            fragment.appendChild(particle);
            particles.push(particle);
        }

        field.appendChild(fragment);

        // A CSS-only fallback still displays a static particle cloud if Anime.js fails.
        if (!animeApi) {
            particles.forEach((particle) => {
                particle.style.opacity = "0.8";
                particle.style.transform = `translate(${particle.dataset.baseX}px, ${particle.dataset.baseY}px) scale(1)`;
            });
            console.warn("Anime.js did not load. Showing static particle cloud.");
            return;
        }

        if (reduceMotion) {
            particles.forEach((particle) => {
                particle.style.opacity = "0.8";
                particle.style.transform = `translate(${particle.dataset.baseX}px, ${particle.dataset.baseY}px) scale(1)`;
            });
            return;
        }

        // Reveal particles in a center-out stagger, then keep them gently floating.
        animeApi({
            targets: particles,
            opacity: [
                { value: 0.15, duration: 0 },
                { value: () => 0.45 + Math.random() * 0.55, duration: 900 }
            ],
            scale: [
                { value: 0.25, duration: 0 },
                { value: () => 0.65 + Math.random() * 0.65, duration: 1100 }
            ],
            delay: animeApi.stagger(8, { from: "center" }),
            easing: "easeOutExpo",
            complete: () => {
                particles.forEach((particle, index) => {
                    const baseX = Number(particle.dataset.baseX);
                    const baseY = Number(particle.dataset.baseY);

                    animeApi({
                        targets: particle,
                        translateX: [baseX, baseX + (Math.random() * 18 - 9)],
                        translateY: [baseY, baseY + (Math.random() * 18 - 9)],
                        opacity: [0.45, 0.75 + Math.random() * 0.25],
                        duration: 2200 + Math.random() * 2200,
                        delay: index * 5,
                        direction: "alternate",
                        loop: true,
                        easing: "easeInOutSine"
                    });
                });
            }
        });

        // Cursor attraction is applied with the independent CSS translate property,
        // so it does not cancel Anime.js transforms or the floating animation.
        let pointerFrame = null;
        let lastPointer = null;

        const moveParticles = (event) => {
            const rect = blob.getBoundingClientRect();
            const pointerX = event.clientX - rect.left - rect.width / 2;
            const pointerY = event.clientY - rect.top - rect.height / 2;

            lastPointer = { x: pointerX, y: pointerY };

            if (pointerFrame) cancelAnimationFrame(pointerFrame);
            pointerFrame = requestAnimationFrame(() => {
                particles.forEach((particle) => {
                    const x = Number(particle.dataset.baseX);
                    const y = Number(particle.dataset.baseY);
                    const dx = x - pointerX;
                    const dy = y - pointerY;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const influence = Math.max(0, 1 - distance / 190);
                    const push = influence * 10;

                    particle.style.translate = `${(dx / (distance || 1)) * push}px ${(dy / (distance || 1)) * push}px`;
                });
            });
        };

        const resetParticles = () => {
            lastPointer = null;
            particles.forEach((particle) => {
                particle.style.translate = "0 0";
            });
        };

        if (window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            hero.addEventListener("pointermove", moveParticles, { passive: true });
            hero.addEventListener("pointerleave", resetParticles, { passive: true });
        }

        // Keep a small parallax response on the blob itself without moving hero content.
        hero.addEventListener("pointermove", (event) => {
            const bounds = hero.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            blob.style.setProperty("--blob-shift-x", `${x * 9}px`);
            blob.style.setProperty("--blob-shift-y", `${y * 9}px`);
        }, { passive: true });

        hero.addEventListener("pointerleave", () => {
            blob.style.setProperty("--blob-shift-x", "0px");
            blob.style.setProperty("--blob-shift-y", "0px");
        }, { passive: true });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initParticleBlob, { once: true });
    } else {
        initParticleBlob();
    }
})();
