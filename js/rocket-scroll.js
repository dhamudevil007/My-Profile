(() => {
    "use strict";

    const hero = document.querySelector("#home");
    const stage = document.querySelector("#rocketStage");

    if (!hero || !stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = null;
    let currentProgress = 0;
    let targetProgress = 0;

    function getPageProgress() {
        const maxScroll = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
        );
        return Math.max(0, Math.min(1, (window.scrollY || window.pageYOffset) / maxScroll));
    }

    function renderRocket() {
        currentProgress = targetProgress;

        const mobile = window.innerWidth <= 640;
        const startPosition = mobile ? 14 : 10;
        const endPosition = mobile ? 86 : 90;
        const position = startPosition + (endPosition - startPosition) * currentProgress;

        stage.style.setProperty("--rocket-position", `${position.toFixed(3)}%`);
        frameId = null;
    }

    function requestUpdate() {
        targetProgress = getPageProgress();
        if (frameId === null) {
            frameId = window.requestAnimationFrame(renderRocket);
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
    } else {
        const setReducedMotionPosition = () => {
            targetProgress = getPageProgress();
            currentProgress = targetProgress;
            const mobile = window.innerWidth <= 640;
            const startPosition = mobile ? 14 : 10;
            const endPosition = mobile ? 86 : 90;
            const position = startPosition + (endPosition - startPosition) * currentProgress;
            stage.style.setProperty("--rocket-position", `${position.toFixed(3)}%`);
        };
        window.addEventListener("scroll", setReducedMotionPosition, { passive: true });
        window.addEventListener("resize", setReducedMotionPosition, { passive: true });
        setReducedMotionPosition();
    }

    if (!reducedMotion) {
        requestUpdate();
    }
})();
