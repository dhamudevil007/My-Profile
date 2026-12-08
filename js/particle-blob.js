
/* =========================================
   DHAMU.DEV - ANIME.JS PARTICLE BLOB
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const blob = document.getElementById("particleBlob");
    const field = document.getElementById("particleField");

    if (!blob || !field) return;

    if (typeof anime === "undefined") {
        console.error("Anime.js is not loaded.");
        return;
    }

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const particleCount = window.innerWidth <= 768 ? 75 : 150;
    const particles = [];

    // Create staggered particles
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");

        const angle = Math.random() * Math.PI * 2;
        const radius = 45 + Math.random() * 145;

        const baseX = Math.cos(angle) * radius;
        const baseY = Math.sin(angle) * radius;

        const size = 2 + Math.random() * 3;

        particle.className =
            "blob-particle " +
            (Math.random() > 0.5 ? "purple" : "blue");

        particle.style.setProperty(
            "--particle-size",
            `${size}px`
        );

        particle.dataset.baseX = baseX;
        particle.dataset.baseY = baseY;

        field.appendChild(particle);
        particles.push(particle);
    }

    // Initial staggered reveal
    if (!reduceMotion) {
        anime({
            targets: particles,
            translateX: (element) => Number(element.dataset.baseX),
            translateY: (element) => Number(element.dataset.baseY),
            opacity: () => 0.35 + Math.random() * 0.65,
            scale: [
                { value: 0, duration: 0 },
                { value: () => 0.6 + Math.random() * 0.9, duration: 900 }
            ],
            delay: anime.stagger(7, { from: "center" }),
            duration: 1300,
            easing: "easeOutExpo"
        });

        // Gentle floating motion
        particles.forEach((particle, index) => {
            anime({
                targets: particle,
                translateY: [
                    Number(particle.dataset.baseY),
                    Number(particle.dataset.baseY) - 9,
                    Number(particle.dataset.baseY) + 7,
                    Number(particle.dataset.baseY)
                ],
                duration: 2500 + (index % 8) * 250,
                delay: index * 12,
                loop: true,
                easing: "easeInOutSine"
            });
        });
    } else {
        particles.forEach((particle) => {
            particle.style.opacity = "0.7";
            particle.style.transform =
                `translate(${particle.dataset.baseX}px, ${particle.dataset.baseY}px)`;
        });
    }

    // Fluid cursor interaction
    let pointerFrame = null;
    let pointerX = 0;
    let pointerY = 0;

    function moveParticles() {
        pointerFrame = null;

        const rect = blob.getBoundingClientRect();

        const cursorX = pointerX - (rect.left + rect.width / 2);
        const cursorY = pointerY - (rect.top + rect.height / 2);

        const influenceRadius = 155;

        anime.remove(particles);

        anime({
            targets: particles,

            translateX: (element) => {
                const baseX = Number(element.dataset.baseX);
                const baseY = Number(element.dataset.baseY);

                const dx = baseX - cursorX;
                const dy = baseY - cursorY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance >= influenceRadius || distance === 0) {
                    return baseX;
                }

                const force =
                    (1 - distance / influenceRadius) * 38;

                return baseX + (dx / distance) * force;
            },

            translateY: (element) => {
                const baseX = Number(element.dataset.baseX);
                const baseY = Number(element.dataset.baseY);

                const dx = baseX - cursorX;
                const dy = baseY - cursorY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance >= influenceRadius || distance === 0) {
                    return baseY;
                }

                const force =
                    (1 - distance / influenceRadius) * 38;

                return baseY + (dy / distance) * force;
            },

            duration: 550,
            easing: "easeOutExpo"
        });
    }

    const hero = blob.closest(".hero") || blob;

    hero.addEventListener("pointermove", (event) => {
        if (reduceMotion || event.pointerType === "touch") return;

        pointerX = event.clientX;
        pointerY = event.clientY;

        if (!pointerFrame) {
            pointerFrame = requestAnimationFrame(moveParticles);
        }
    });

    hero.addEventListener("pointerleave", () => {
        if (reduceMotion) return;

        if (pointerFrame) {
            cancelAnimationFrame(pointerFrame);
            pointerFrame = null;
        }

        anime.remove(particles);

        anime({
            targets: particles,
            translateX: (element) => Number(element.dataset.baseX),
            translateY: (element) => Number(element.dataset.baseY),
            duration: 700,
            easing: "easeOutElastic(1, .6)"
        });
    });

    console.log("Dhamu.DEV Particle Blob initialized!");
});

