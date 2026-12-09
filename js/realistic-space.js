
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.getElementById("spaceCanvas");
const stage = document.getElementById("spaceStage");

if (canvas && stage) {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        stage.clientWidth / stage.clientHeight,
        0.1,
        1000
    );

    camera.position.set(0, 8, 23);

    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));

    const sunLight = new THREE.PointLight(0xc18aff, 180, 100);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // Star field
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = [];

    for (let i = 0; i < 1800; i++) {
        starPositions.push(
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 70,
            (Math.random() - 0.5) * 100
        );
    }

    starGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const stars = new THREE.Points(
        starGeometry,
        new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.12,
            transparent: true,
            opacity: 0.85
        })
    );

    scene.add(stars);

    // Central developer planet
    const center = new THREE.Group();
    scene.add(center);

    const core = new THREE.Mesh(
        new THREE.SphereGeometry(1.8, 64, 64),
        new THREE.MeshStandardMaterial({
            color: 0x6821bd,
            emissive: 0x421080,
            emissiveIntensity: 1.5,
            roughness: 0.4,
            metalness: 0.3
        })
    );

    center.add(core);

    // Glowing atmosphere
    const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(2.05, 48, 48),
        new THREE.MeshBasicMaterial({
            color: 0xb46aff,
            transparent: true,
            opacity: 0.13,
            side: THREE.BackSide
        })
    );

    center.add(atmosphere);

    // DG label
    function makeLabel(text, color = "#ffffff") {
        const labelCanvas = document.createElement("canvas");
        labelCanvas.width = 512;
        labelCanvas.height = 128;

        const ctx = labelCanvas.getContext("2d");
        ctx.font = "bold 72px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = color;
        ctx.shadowBlur = 20;
        ctx.fillStyle = color;
        ctx.fillText(text, 256, 64);

        const texture = new THREE.CanvasTexture(labelCanvas);

        const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({
                map: texture,
                transparent: true,
                depthWrite: false
            })
        );

        sprite.scale.set(3.8, 0.95, 1);
        return sprite;
    }

    const dgLabel = makeLabel("DG");
    dgLabel.position.set(0, 0, 1.9);
    center.add(dgLabel);

    // Technology planets
    const technologies = [
        { name: "C#", description: "C# programming and object-oriented development.", color: 0x9b55ff, distance: 4.5, size: 0.48 },
        { name: ".NET", description: "ASP.NET MVC and application development.", color: 0x6d9dff, distance: 6.2, size: 0.62 },
        { name: "SQL", description: "SQL Server, database design and stored procedures.", color: 0x39c7ff, distance: 8, size: 0.58 },
        { name: "JS", description: "JavaScript, jQuery and interactive frontend development.", color: 0xffc45c, distance: 9.8, size: 0.48 },
        { name: "HTML", description: "HTML, CSS and responsive web design.", color: 0xff638f, distance: 11.6, size: 0.58 },
        { name: "GIT", description: "Git, GitHub and version control.", color: 0x6dffbb, distance: 13.4, size: 0.48 }
    ];

    const planetObjects = [];

    technologies.forEach((tech, index) => {

        // Orbit path
        const orbit = new THREE.Mesh(
            new THREE.TorusGeometry(tech.distance, 0.012, 8, 160),
            new THREE.MeshBasicMaterial({
                color: 0x9870c9,
                transparent: true,
                opacity: 0.3
            })
        );

        orbit.rotation.x = Math.PI / 2;
        scene.add(orbit);

        // Planet
        const planet = new THREE.Mesh(
            new THREE.SphereGeometry(tech.size, 48, 48),
            new THREE.MeshStandardMaterial({
                color: tech.color,
                roughness: 0.65,
                metalness: 0.15,
                emissive: tech.color,
                emissiveIntensity: 0.18
            })
        );

        const angle = index * (Math.PI * 2 / technologies.length);

        planet.position.set(
            Math.cos(angle) * tech.distance,
            0,
            Math.sin(angle) * tech.distance
        );

        scene.add(planet);

        // Planet atmosphere
        const glow = new THREE.Mesh(
            new THREE.SphereGeometry(tech.size * 1.3, 32, 32),
            new THREE.MeshBasicMaterial({
                color: tech.color,
                transparent: true,
                opacity: 0.12,
                side: THREE.BackSide
            })
        );

        planet.add(glow);

        // Text label
        const label = makeLabel(tech.name);
        label.scale.set(2.2, 0.55, 1);
        label.position.set(0, tech.size + 0.65, 0);
        planet.add(label);

        planet.userData = tech;
        planetObjects.push({
            mesh: planet,
            tech,
            angle,
            speed: 0.12 + index * 0.015
        });
    });

    // Interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const infoLabel = document.getElementById("spaceInfoLabel");
    const infoTitle = document.getElementById("spaceInfoTitle");
    const infoDescription = document.getElementById("spaceInfoDescription");

    canvas.addEventListener("click", event => {

        const rect = canvas.getBoundingClientRect();

        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(pointer, camera);

        const hits = raycaster.intersectObjects(
            planetObjects.map(item => item.mesh)
        );

        if (hits.length > 0) {
            const tech = hits[0].object.userData;

            infoLabel.textContent = "TECHNOLOGY SELECTED";
            infoTitle.textContent = tech.name;
            infoDescription.textContent = tech.description;
        }
    });

    // Mouse camera interaction
    let targetX = 0;
    let targetY = 0;

    stage.addEventListener("pointermove", event => {
        const rect = stage.getBoundingClientRect();

        targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 1.5;
        targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.8;
    });

    // Animation
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        core.rotation.y += 0.003;
        atmosphere.rotation.y -= 0.001;

        planetObjects.forEach(item => {
            item.angle += item.speed * 0.001;

            item.mesh.position.x =
                Math.cos(item.angle) * item.tech.distance;

            item.mesh.position.z =
                Math.sin(item.angle) * item.tech.distance;

            item.mesh.rotation.y += 0.008;
        });

        stars.rotation.y = elapsed * 0.003;

        camera.position.x += (targetX - camera.position.x * 0.025) * 0.025;
        camera.position.y += (8 - targetY - camera.position.y) * 0.015;

        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }

    animate();

    // Responsive resizing
    window.addEventListener("resize", () => {
        const width = stage.clientWidth;
        const height = stage.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
}
