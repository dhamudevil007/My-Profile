
(() => {
    "use strict";

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    // Scroll progress indicator
    const progress = document.createElement("div");
    progress.className = "motion-scroll-indicator";
    document.body.appendChild(progress);

    // Elements to animate as they enter the screen
    const selectors = [
        ".section-heading",
        ".about-grid > *",
        ".skill-panel",
        ".project-card",
        ".video-wrapper",
        ".timeline-item",
        ".contact-grid > *",
        ".globe-heading",
        ".globe-container",
        ".space-heading",
        ".space-stage"
    ];

    const animatedElements = document.querySelectorAll(
        selectors.join(",")
    );

    animatedElements.forEach((element, index) => {
        element.classList.add("ad-motion-reveal");

        const delay = (index % 4) * 100;
        element.style.setProperty("--motion-delay", `${delay}ms`);
    });

    // Reveal observer
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("motion-visible");

                    // Animate skill bars when their panel appears
                    if (entry.target.classList.contains("skill-panel")) {
                        const fills = entry.target.querySelectorAll(
                            ".skill-level-fill"
                        );

                        fills.forEach(fill => {
                            const targetWidth =
                                fill.dataset.level ||
                                fill.dataset.progress;

                            if (targetWidth) {
                                fill.style.width =
                                    `${parseFloat(targetWidth)}%`;
                            }
                        });
                    }

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.14,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    animatedElements.forEach(element => observer.observe(element));

    // Background parallax targets
    const parallaxElements = document.querySelectorAll(
        ".nebula-right, .nebula-left, .hero-orb-glow"
    );

    parallaxElements.forEach(element => {
        element.classList.add("motion-parallax");
    });

    let ticking = false;

    function updateMotion() {
        const scrollTop = window.scrollY;
        const maxScroll =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const scrollProgress = maxScroll > 0
            ? scrollTop / maxScroll
            : 0;

        document.documentElement.style.setProperty(
            "--motion-scroll",
            scrollProgress
        );

        parallaxElements.forEach((element, index) => {
            const speed = index === 0 ? 0.12 : 0.07;
            const movement = scrollTop * speed;

            element.style.setProperty(
                "--motion-y",
                `${movement}px`
            );
        });

        ticking = false;
    }

    window.addEventListener("scroll", () => {
        if (!ticking) {
            requestAnimationFrame(updateMotion);
            ticking = true;
        }
    }, { passive: true });

    updateMotion();

    // Subtle pointer-based light movement
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        let pointerFrame = null;

        document.addEventListener("pointermove", event => {
            if (pointerFrame) return;

            pointerFrame = requestAnimationFrame(() => {
                document.documentElement.style.setProperty(
                    "--pointer-x",
                    `${event.clientX}px`
                );

                document.documentElement.style.setProperty(
                    "--pointer-y",
                    `${event.clientY}px`
                );

                pointerFrame = null;
            });
        }, { passive: true });
    }

})();
