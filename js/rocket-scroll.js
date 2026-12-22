(() => {
    "use strict";

    const hero = document.querySelector("#home");
    const stage = document.querySelector("#rocketStage");

    if (!hero || !stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = null;

    function updateRocket() {
        const rect = hero.getBoundingClientRect();
        const viewportProgress = Math.max(
            0,
            Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight * 0.25))
        );
        stage.style.setProperty("--rocket-scroll", viewportProgress.toFixed(3));
        stage.style.setProperty(
            "--rocket-scroll-y",
            `${viewportProgress * (window.innerWidth <= 640 ? 55 : 90)}px`
        );
        stage.style.setProperty(
            "--rocket-scale",
            (window.innerWidth <= 640
                ? 0.82 + viewportProgress * 0.05
                : 1 + viewportProgress * 0.07).toFixed(3)
        );
        frameId = null;
    }

    function requestUpdate() {
        if (frameId === null) {
            frameId = window.requestAnimationFrame(updateRocket);
        }
    }

    if (!reducedMotion) {
        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", requestUpdate, { passive: true });

        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            hero.addEventListener("pointermove", (event) => {
                const rect = hero.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                stage.style.setProperty("--rocket-pointer-x", `${x * 18}px`);
                stage.style.setProperty("--rocket-pointer-y", `${y * 14}px`);
            });

            hero.addEventListener("pointerleave", () => {
                stage.style.setProperty("--rocket-pointer-x", "0px");
                stage.style.setProperty("--rocket-pointer-y", "0px");
            });
        }
    }

    updateRocket();
})();
