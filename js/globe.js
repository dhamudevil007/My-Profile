
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.getElementById("globeCanvas");

if (canvas) {
    try {
        // Scene
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            45,
            1,
            0.1,
            100
        );

        camera.position.z = 5.5;

        // Renderer
        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        // Main globe group
        const globeGroup = new THREE.Group();
        scene.add(globeGroup);

        // Outer transparent glow
        const glowGeometry = new THREE.SphereGeometry(1.73, 48, 48);

        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0x7629dc,
            transparent: true,
            opacity: 0.07,
            side: THREE.BackSide
        });

        const glow = new THREE.Mesh(
            glowGeometry,
            glowMaterial
        );

        globeGroup.add(glow);

        // Wireframe globe
        const globeGeometry = new THREE.SphereGeometry(
            1.65,
            48,
            48
        );

        const globeMaterial = new THREE.MeshBasicMaterial({
            color: 0x9b5cff,
            wireframe: true,
            transparent: true,
            opacity: 0.48
        });

        const wireGlobe = new THREE.Mesh(
            globeGeometry,
            globeMaterial
        );

        globeGroup.add(wireGlobe);

        // Glowing points on globe surface
        const pointPositions = [];

        for (let i = 0; i < 2200; i++) {
            const phi = Math.acos(2 * Math.random() - 1);
            const theta = Math.random() * Math.PI * 2;

            const radius = 1.67;

            const x = radius * Math.sin(phi) * Math.cos(theta);
            const y = radius * Math.sin(phi) * Math.sin(theta);
            const z = radius * Math.cos(phi);

            pointPositions.push(x, y, z);
        }

        const pointGeometry = new THREE.BufferGeometry();

        pointGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(pointPositions, 3)
        );

        const pointMaterial = new THREE.PointsMaterial({
            color: 0x38bdf8,
            size: 0.018,
            transparent: true,
            opacity: 0.9,
            sizeAttenuation: true
        });

        const globePoints = new THREE.Points(
            pointGeometry,
            pointMaterial
        );

        globeGroup.add(globePoints);

        // Orbit rings
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.65
        });

        const ring1 = new THREE.Mesh(
            new THREE.TorusGeometry(2.05, 0.008, 8, 150),
            ringMaterial
        );

        ring1.rotation.x = 1.15;
        ring1.rotation.y = 0.25;

        globeGroup.add(ring1);

        const ring2 = new THREE.Mesh(
            new THREE.TorusGeometry(2.15, 0.006, 8, 150),
            new THREE.MeshBasicMaterial({
                color: 0xa855f7,
                transparent: true,
                opacity: 0.5
            })
        );

        ring2.rotation.x = 0.45;
        ring2.rotation.y = 1.1;

        globeGroup.add(ring2);

        // Background stars
        const starPositions = [];

        for (let i = 0; i < 700; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 14,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 8
            );
        }

        const starGeometry = new THREE.BufferGeometry();

        starGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(starPositions, 3)
        );

        const stars = new THREE.Points(
            starGeometry,
            new THREE.PointsMaterial({
                color: 0xffffff,
                size: 0.018,
                transparent: true,
                opacity: 0.7
            })
        );

        scene.add(stars);

        // Mouse interaction
        let targetRotationX = 0;
        let targetRotationY = 0;

        let pointerDown = false;
        let previousX = 0;
        let previousY = 0;

        canvas.addEventListener("pointermove", (event) => {
            const rect = canvas.getBoundingClientRect();

            const mouseX =
                ((event.clientX - rect.left) / rect.width) * 2 - 1;

            const mouseY =
                ((event.clientY - rect.top) / rect.height) * 2 - 1;

            if (pointerDown) {
                targetRotationY += (event.clientX - previousX) * 0.006;
                targetRotationX += (event.clientY - previousY) * 0.006;
            } else {
                targetRotationY = mouseX * 0.45;
                targetRotationX = mouseY * 0.3;
            }

            previousX = event.clientX;
            previousY = event.clientY;
        });

        canvas.addEventListener("pointerdown", (event) => {
            pointerDown = true;
            previousX = event.clientX;
            previousY = event.clientY;
            canvas.setPointerCapture(event.pointerId);
        });

        canvas.addEventListener("pointerup", () => {
            pointerDown = false;
        });

        canvas.addEventListener("pointercancel", () => {
            pointerDown = false;
        });

        // Responsive canvas
        function resizeGlobe() {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;

            if (!width || !height) return;

            renderer.setSize(width, height, false);

            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }

        resizeGlobe();

        window.addEventListener("resize", resizeGlobe);

        // Animation
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        function animate() {
            requestAnimationFrame(animate);

            if (!reduceMotion) {
                globeGroup.rotation.y += 0.0025;
                ring1.rotation.z += 0.0015;
                ring2.rotation.z -= 0.001;
                stars.rotation.y += 0.00015;
            }

            globeGroup.rotation.x +=
                (targetRotationX - globeGroup.rotation.x) * 0.035;

            if (!pointerDown) {
                globeGroup.rotation.y +=
                    (targetRotationY - globeGroup.rotation.y) * 0.015;
            }

            renderer.render(scene, camera);
        }

        animate();

    } catch (error) {
        console.error("3D Globe error:", error);

        const message = document.createElement("p");
        message.textContent =
            "3D Globe could not start. Please check WebGL support and internet connection.";

        message.style.color = "#c084fc";
        message.style.textAlign = "center";

        canvas.parentElement.appendChild(message);
    }
}

