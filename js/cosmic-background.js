import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm";

(() => {
    "use strict";

    const canvas = document.getElementById("cosmicScene");
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;
    const mobile = window.matchMedia("(max-width: 700px)").matches;

    let renderer;
    let animationFrame = null;
    let resizeObserver;

    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 90);
        camera.position.z = 24;

        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: false,
            powerPreference: "low-power"
        });
        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, mobile ? 1.15 : 1.5)
        );
        renderer.setClearColor(0x000000, 0);

        const ambientLight = new THREE.AmbientLight(0x9caee8, 1.25);
        scene.add(ambientLight);

        const blueLight = new THREE.PointLight(0x559bff, 20, 32);
        blueLight.position.set(-7, 5, 5);
        scene.add(blueLight);

        const greenLight = new THREE.PointLight(0x4bd4a3, 10, 28);
        greenLight.position.set(6, -4, 2);
        scene.add(greenLight);

        const viewport = { width: 1, height: 1, halfWidth: 1, halfHeight: 1 };
        const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
        const scroll = { value: 0, target: 0 };
        const starCount = mobile ? 380 : 720;
        const starPositions = new Float32Array(starCount * 3);
        const starColors = new Float32Array(starCount * 3);
        const starBaseColors = new Float32Array(starCount * 3);
        const starBrightness = new Float32Array(starCount);
        const starPhases = new Float32Array(starCount);
        const starFrequencies = new Float32Array(starCount);
        const starNormalizedPositions = new Float32Array(starCount * 2);
        const starGeometry = new THREE.BufferGeometry();

        const starPalette = [
            new THREE.Color("#d8e9ff"),
            new THREE.Color("#9ecbff"),
            new THREE.Color("#c6a9ff"),
            new THREE.Color("#9af3d0")
        ];

        for (let index = 0; index < starCount; index += 1) {
            const offset = index * 3;
            starNormalizedPositions[index * 2] = Math.random() * 2 - 1;
            starNormalizedPositions[index * 2 + 1] = Math.random() * 2 - 1;
            starPositions[offset + 2] = -13 + Math.random() * 20;
            const color = starPalette[Math.floor(Math.random() * starPalette.length)];
            const brightness = 0.36 + Math.random() * 0.64;
            starBrightness[index] = brightness;
            starPhases[index] = Math.random() * Math.PI * 2;
            starFrequencies[index] = 0.45 + Math.random() * 1.8;
            starBaseColors[offset] = color.r;
            starBaseColors[offset + 1] = color.g;
            starBaseColors[offset + 2] = color.b;
            starColors[offset] = color.r * brightness;
            starColors[offset + 1] = color.g * brightness;
            starColors[offset + 2] = color.b * brightness;
        }

        starGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(starPositions, 3)
        );
        const starColorAttribute = new THREE.BufferAttribute(starColors, 3);
        starColorAttribute.setUsage(THREE.DynamicDrawUsage);
        starGeometry.setAttribute("color", starColorAttribute);

        const starMaterial = new THREE.PointsMaterial({
            size: mobile ? 0.075 : 0.09,
            vertexColors: true,
            transparent: true,
            opacity: 0.86,
            depthWrite: false,
            sizeAttenuation: true
        });
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);

        const distantStars = new THREE.Group();
        scene.add(distantStars);
        const distantStarCount = mobile ? 120 : 220;
        const distantPositions = new Float32Array(distantStarCount * 3);
        for (let index = 0; index < distantStarCount; index += 1) {
            const offset = index * 3;
            distantPositions[offset] = Math.random() * 2 - 1;
            distantPositions[offset + 1] = Math.random() * 2 - 1;
            distantPositions[offset + 2] = -14 + Math.random() * 5;
        }
        const distantGeometry = new THREE.BufferGeometry();
        distantGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(distantPositions, 3)
        );
        const farStars = new THREE.Points(
            distantGeometry,
            new THREE.PointsMaterial({
                color: 0x9ab8e8,
                size: 0.045,
                transparent: true,
                opacity: 0.36,
                depthWrite: false
            })
        );
        distantStars.add(farStars);

        const asteroids = [];
        const asteroidCount = mobile ? 4 : 7;

        function createAsteroidGeometry(seed) {
            const geometry = new THREE.IcosahedronGeometry(1, 1);
            const positions = geometry.attributes.position;

            for (let index = 0; index < positions.count; index += 1) {
                const x = positions.getX(index);
                const y = positions.getY(index);
                const z = positions.getZ(index);
                const noise = 0.82 + (
                    Math.abs(Math.sin(index * 17.31 + seed * 9.17)) * 0.24
                );
                positions.setXYZ(index, x * noise, y * noise, z * noise);
            }

            geometry.computeVertexNormals();
            return geometry;
        }

        function createSatellite() {
            const satellite = new THREE.Group();
            const body = new THREE.Mesh(
                new THREE.BoxGeometry(0.2, 0.23, 0.18),
                new THREE.MeshStandardMaterial({
                    color: 0xc3d1e8,
                    metalness: 0.78,
                    roughness: 0.3
                })
            );
            satellite.add(body);

            const panelMaterial = new THREE.MeshStandardMaterial({
                color: 0x3278b6,
                emissive: 0x102b4b,
                emissiveIntensity: 0.7,
                metalness: 0.55,
                roughness: 0.42
            });
            const panelGeometry = new THREE.BoxGeometry(0.48, 0.18, 0.025);

            [-1, 1].forEach(direction => {
                const panel = new THREE.Mesh(panelGeometry, panelMaterial);
                panel.position.x = direction * 0.36;
                satellite.add(panel);

                const rail = new THREE.Mesh(
                    new THREE.BoxGeometry(0.025, 0.24, 0.035),
                    new THREE.MeshStandardMaterial({
                        color: 0xb9c9e2,
                        metalness: 0.75,
                        roughness: 0.35
                    })
                );
                rail.position.x = direction * 0.36;
                satellite.add(rail);
            });

            const antenna = new THREE.Mesh(
                new THREE.CylinderGeometry(0.008, 0.008, 0.26, 5),
                new THREE.MeshStandardMaterial({
                    color: 0xc8d7e9,
                    metalness: 0.75,
                    roughness: 0.32
                })
            );
            antenna.position.y = 0.22;
            satellite.add(antenna);

            const dish = new THREE.Mesh(
                new THREE.SphereGeometry(0.07, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2),
                new THREE.MeshStandardMaterial({
                    color: 0x8ddcff,
                    emissive: 0x174e76,
                    emissiveIntensity: 0.8,
                    metalness: 0.5,
                    roughness: 0.3
                })
            );
            dish.position.set(0, 0.35, 0);
            satellite.add(dish);

            return satellite;
        }

        function createRocket() {
            const rocket = new THREE.Group();
            rocket.userData.travel = -1;
            const hull = new THREE.MeshStandardMaterial({
                color: 0xdbe5f4,
                metalness: 0.72,
                roughness: 0.27
            });
            const darkMetal = new THREE.MeshStandardMaterial({
                color: 0x54667e,
                metalness: 0.8,
                roughness: 0.34
            });
            const accent = new THREE.MeshStandardMaterial({
                color: 0x52c8ed,
                emissive: 0x14648b,
                emissiveIntensity: 0.85,
                metalness: 0.36,
                roughness: 0.3
            });

            const body = new THREE.Mesh(
                new THREE.CylinderGeometry(0.095, 0.13, 0.72, 10),
                hull
            );
            rocket.add(body);

            const nose = new THREE.Mesh(
                new THREE.ConeGeometry(0.095, 0.31, 10),
                hull
            );
            nose.position.y = 0.51;
            rocket.add(nose);

            const engine = new THREE.Mesh(
                new THREE.CylinderGeometry(0.075, 0.11, 0.15, 8),
                darkMetal
            );
            engine.position.y = -0.42;
            rocket.add(engine);

            const window = new THREE.Mesh(
                new THREE.SphereGeometry(0.052, 10, 8),
                accent
            );
            window.scale.z = 0.45;
            window.position.set(0, 0.12, 0.097);
            rocket.add(window);

            [-1, 1].forEach(direction => {
                const finShape = new THREE.Shape();
                finShape.moveTo(0, -0.24);
                finShape.lineTo(direction * 0.22, -0.42);
                finShape.lineTo(direction * 0.1, -0.08);
                finShape.closePath();
                const fin = new THREE.Mesh(
                    new THREE.ShapeGeometry(finShape),
                    darkMetal
                );
                fin.position.z = -0.025;
                rocket.add(fin);
            });

            const flame = new THREE.Mesh(
                new THREE.ConeGeometry(0.082, 0.34, 8),
                new THREE.MeshBasicMaterial({
                    color: 0x73ddff,
                    transparent: true,
                    opacity: 0.78
                })
            );
            flame.rotation.z = Math.PI;
            flame.position.y = -0.62;
            rocket.add(flame);

            const innerFlame = new THREE.Mesh(
                new THREE.ConeGeometry(0.042, 0.23, 7),
                new THREE.MeshBasicMaterial({
                    color: 0xd3f7ff,
                    transparent: true,
                    opacity: 0.88
                })
            );
            innerFlame.rotation.z = Math.PI;
            innerFlame.position.y = -0.59;
            rocket.add(innerFlame);

            rocket.rotation.z = -Math.PI / 2;
            rocket.scale.setScalar(mobile ? 0.56 : 0.68);
            rocket.position.z = -1;
            scene.add(rocket);

            return { rocket, flame, innerFlame };
        }

        function createMeteor() {
            const meteor = new THREE.Group();
            const tail = new THREE.Mesh(
                new THREE.CylinderGeometry(0.002, 0.022, 0.72, 6),
                new THREE.MeshBasicMaterial({
                    color: 0x83dcff,
                    transparent: true,
                    opacity: 0
                })
            );
            tail.position.y = -0.36;
            tail.rotation.z = -0.72 - Math.PI / 2;
            meteor.add(tail);

            const head = new THREE.Mesh(
                new THREE.SphereGeometry(0.034, 7, 6),
                new THREE.MeshBasicMaterial({
                    color: 0xe7fbff,
                    transparent: true,
                    opacity: 0
                })
            );
            meteor.add(head);
            meteor.position.z = 2;
            meteor.visible = false;
            scene.add(meteor);
            return { group: meteor, parts: [tail, head] };
        }

        const satelliteConfigs = mobile
            ? [
                { x: -0.36, y: 0.24, z: -5, scale: 0.62, drift: 0.09 },
                { x: 0.34, y: -0.26, z: -8, scale: 0.55, drift: 0.07 }
            ]
            : [
                { x: -0.36, y: 0.27, z: -5, scale: 0.78, drift: 0.1 },
                { x: 0.35, y: -0.25, z: -8, scale: 0.64, drift: 0.08 }
            ];
        const satellites = satelliteConfigs.map((config, index) => {
            const group = createSatellite();
            group.scale.setScalar(config.scale);
            group.position.z = config.z;
            group.userData.config = config;
            group.userData.normalizedX = config.x;
            group.userData.normalizedY = config.y;
            group.userData.phase = index * 1.6;
            group.userData.float = 0;
            scene.add(group);
            return group;
        });

        for (let index = 0; index < asteroidCount; index += 1) {
            const geometry = createAsteroidGeometry(index);
            const color = index % 3 === 0 ? 0x536e76 : 0x5b536f;
            const asteroid = new THREE.Mesh(
                geometry,
                new THREE.MeshStandardMaterial({
                    color,
                    roughness: 0.96,
                    metalness: 0.08,
                    flatShading: true,
                    transparent: true,
                    opacity: 0.46 + Math.random() * 0.2
                })
            );
            const scale = 0.08 + Math.random() * 0.13;
            asteroid.scale.setScalar(scale);
            asteroid.position.z = -10 - Math.random() * 4;
            asteroid.userData.normalizedX = Math.random() * 1.8 - 0.9;
            asteroid.userData.normalizedY = Math.random() * 1.8 - 0.9;
            asteroid.userData.spin = (Math.random() - 0.5) * 0.0025;
            asteroid.userData.drift = 0.045 + Math.random() * 0.09;
            asteroid.userData.phase = Math.random() * Math.PI * 2;
            scene.add(asteroid);
            asteroids.push(asteroid);
        }

        const { rocket, flame, innerFlame } = createRocket();
        const meteors = [createMeteor(), createMeteor()];
        const clock = new THREE.Clock();

        function updateObjectPositions() {
            const starAttribute = starGeometry.attributes.position;
            const distantAttribute = distantGeometry.attributes.position;

            for (let index = 0; index < starCount; index += 1) {
                starAttribute.setXY(
                    index,
                    starNormalizedPositions[index * 2] * viewport.halfWidth,
                    starNormalizedPositions[index * 2 + 1] * viewport.halfHeight
                );
            }
            starAttribute.needsUpdate = true;

            for (let index = 0; index < distantStarCount; index += 1) {
                distantAttribute.setXY(
                    index,
                    distantPositions[index * 3] * viewport.halfWidth,
                    distantPositions[index * 3 + 1] * viewport.halfHeight
                );
            }
            distantAttribute.needsUpdate = true;

            satellites.forEach(satellite => {
                const { config } = satellite.userData;
                satellite.position.x = satellite.userData.normalizedX * viewport.halfWidth;
                satellite.position.y = satellite.userData.normalizedY * viewport.halfHeight;
            });

            asteroids.forEach(asteroid => {
                asteroid.position.x = asteroid.userData.normalizedX * viewport.halfWidth;
                asteroid.position.y = asteroid.userData.normalizedY * viewport.halfHeight;
            });

            updateRocketPosition();
        }

        function updateRocketPosition() {
            rocket.position.x = rocket.userData.travel * (viewport.halfWidth + 1.5);
            rocket.position.y = 1.8;
        }

        function resizeScene() {
            const width = window.innerWidth;
            const height = window.innerHeight;
            if (!width || !height) return;

            viewport.width = width;
            viewport.height = height;
            viewport.halfHeight = 7.3;
            viewport.halfWidth = viewport.halfHeight * (width / height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
            updateObjectPositions();
            if (reducedMotion) renderer.render(scene, camera);
        }

        resizeScene();
        if ("ResizeObserver" in window) {
            resizeObserver = new ResizeObserver(resizeScene);
            resizeObserver.observe(document.documentElement);
        }
        window.addEventListener("resize", resizeScene, { passive: true });

        const activeTweens = new Set();
        const meteorTimers = new Set();
        if (!reducedMotion) {
            activeTweens.add(gsap.fromTo(
                rocket.userData,
                { travel: -1 },
                {
                    travel: 1,
                    duration: 54,
                    ease: "none",
                    repeat: -1,
                    repeatDelay: 3,
                    onUpdate: updateRocketPosition
                }
            ));
            activeTweens.add(gsap.to([flame.scale, innerFlame.scale], {
                y: 1.24,
                x: 1.12,
                duration: 0.42,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
                stagger: 0.08
            }));

            satellites.forEach((satellite, index) => {
                const config = satellite.userData.config;
                activeTweens.add(gsap.fromTo(
                    satellite.userData,
                    { float: 0 },
                    {
                        float: 1,
                        duration: 8 + index * 3,
                        yoyo: true,
                        repeat: -1,
                        ease: "sine.inOut",
                        onUpdate: () => {
                            satellite.position.x = (
                                config.x + satellite.userData.float * config.drift
                            ) * viewport.halfWidth;
                            satellite.position.y = (
                                config.y + Math.sin(satellite.userData.float * Math.PI) * 0.09
                            ) * viewport.halfHeight;
                        }
                    }
                ));
            });
        }

        function scheduleMeteor(meteor, delay = 2500 + Math.random() * 6500) {
            if (reducedMotion) return;

            const timer = window.setTimeout(() => {
                meteorTimers.delete(timer);
                if (document.hidden) {
                    scheduleMeteor(meteor, 1800);
                    return;
                }

                const startX = (Math.random() - 0.5) * viewport.width * 0.9;
                const startY = viewport.halfHeight * (0.65 + Math.random() * 0.5);
                const distance = viewport.width / viewport.height * 7.3 * 1.3;
                meteor.group.visible = true;
                meteor.group.position.set(startX, startY, 2);

                let tween;
                tween = gsap.fromTo(
                    meteor.group.userData,
                    { progress: 0 },
                    {
                        progress: 1,
                        duration: 0.9 + Math.random() * 0.55,
                        ease: "power1.in",
                        onUpdate: () => {
                            const progress = meteor.group.userData.progress;
                            meteor.group.position.x = startX + distance * progress;
                            meteor.group.position.y = startY - distance * 0.58 * progress;
                            const opacity = Math.sin(progress * Math.PI) * 0.88;
                            meteor.parts.forEach(part => {
                                part.material.opacity = opacity;
                            });
                        },
                        onComplete: () => {
                            meteor.group.visible = false;
                            activeTweens.delete(tween);
                            scheduleMeteor(meteor);
                        }
                    }
                );
                activeTweens.add(tween);
            }, delay);
            meteorTimers.add(timer);
        }

        if (!reducedMotion) {
            meteors.forEach((meteor, index) => {
                scheduleMeteor(meteor, 1800 + index * 4200 + Math.random() * 3000);
            });
        }

        let lastFrameTime = 0;
        let frameCount = 0;

        function animate(now = 0) {
            if (document.hidden) return;

            animationFrame = window.requestAnimationFrame(animate);
            if (now - lastFrameTime < 1000 / 30) return;

            const delta = Math.min(clock.getDelta(), 0.05);
            lastFrameTime = now;
            frameCount += 1;

            pointer.x += (pointer.targetX - pointer.x) * 0.035;
            pointer.y += (pointer.targetY - pointer.y) * 0.035;
            scroll.value += (scroll.target - scroll.value) * 0.025;

            if (!reducedMotion) {
                satellites.forEach((satellite, index) => {
                    satellite.rotation.z += (index ? -1 : 1) * delta * 0.12;
                    satellite.rotation.x += delta * 0.045;
                });
                asteroids.forEach(asteroid => {
                    asteroid.rotation.x += asteroid.userData.spin * 0.7;
                    asteroid.rotation.y += asteroid.userData.spin;
                    const drift = now * asteroid.userData.drift * 0.0003 +
                        asteroid.userData.phase;
                    asteroid.position.y =
                        asteroid.userData.normalizedY * viewport.halfHeight +
                        Math.sin(drift) * 0.08;
                    asteroid.position.x =
                        asteroid.userData.normalizedX * viewport.halfWidth +
                        Math.cos(drift) * 0.08;
                });

                if (frameCount % 2 === 0) {
                    for (let index = 0; index < starCount; index += 1) {
                        const pulse = 0.7 + Math.sin(
                            now * 0.001 * starFrequencies[index] + starPhases[index]
                        ) * 0.3;
                        const brightness = starBrightness[index] * pulse;
                        const offset = index * 3;
                        starColors[offset] = starBaseColors[offset] * brightness;
                        starColors[offset + 1] = starBaseColors[offset + 1] * brightness;
                        starColors[offset + 2] = starBaseColors[offset + 2] * brightness;
                    }
                    starColorAttribute.needsUpdate = true;
                }
            }

            stars.position.x = pointer.x * 0.16;
            stars.position.y = -pointer.y * 0.12 - scroll.value * 0.08;
            distantStars.position.x = -pointer.x * 0.08;
            distantStars.position.y = pointer.y * 0.06 - scroll.value * 0.035;
            blueLight.position.x = -7 + pointer.x * 0.8;
            blueLight.position.y = 5 - pointer.y * 0.7;

            const percentX = `${50 + pointer.x * 9}%`;
            const percentY = `${45 - pointer.y * 8}%`;
            document.documentElement.style.setProperty("--space-pointer-x", percentX);
            document.documentElement.style.setProperty("--space-pointer-y", percentY);

            renderer.render(scene, camera);
        }

        function handlePointerMove(event) {
            if (!finePointer) return;
            pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
            pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
        }

        function handlePointerLeave() {
            pointer.targetX = 0;
            pointer.targetY = 0;
        }

        function handleScroll() {
            const maxScroll = Math.max(
                1,
                document.documentElement.scrollHeight - window.innerHeight
            );
            scroll.target = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        }

        if (finePointer && !reducedMotion) {
            window.addEventListener("pointermove", handlePointerMove, { passive: true });
            document.addEventListener("pointerleave", handlePointerLeave);
        }
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        function handleVisibilityChange() {
            if (document.hidden) {
                window.cancelAnimationFrame(animationFrame);
                return;
            }

            lastFrameTime = 0;
            if (!reducedMotion) {
                animationFrame = window.requestAnimationFrame(animate);
            }
        }

        document.addEventListener("visibilitychange", handleVisibilityChange);
        if (reducedMotion) {
            renderer.render(scene, camera);
        } else {
            animationFrame = window.requestAnimationFrame(animate);
        }

        window.addEventListener("pagehide", () => {
            window.cancelAnimationFrame(animationFrame);
            window.removeEventListener("resize", resizeScene);
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerleave", handlePointerLeave);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            resizeObserver?.disconnect();
            activeTweens.forEach(tween => tween.kill());
            activeTweens.clear();
            meteorTimers.forEach(timer => window.clearTimeout(timer));
            renderer.dispose();
        }, { once: true });
    } catch (error) {
        console.error("Cosmic background could not start:", error);
    }
})();
