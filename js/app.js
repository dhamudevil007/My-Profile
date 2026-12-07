/* ==========================================
   DHAMODHARAN PORTFOLIO - MAIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
            });
        });
    }

    // 2. TYPING ANIMATION
    const typingText = document.getElementById("typingText");

    if (typingText) {
        const roles = [
            "C# Developer",
            "ASP.NET MVC Developer",
            "SQL Developer",
            "Creative Thinker"
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (!deleting) {
                charIndex++;
                typingText.textContent = currentRole.substring(0, charIndex);

                if (charIndex === currentRole.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1300);
                    return;
                }
            } else {
                charIndex--;
                typingText.textContent = currentRole.substring(0, charIndex);

                if (charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }

            setTimeout(typeEffect, deleting ? 45 : 90);
        }

        typeEffect();
    }

    // 3. CURRENT YEAR
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // 4. LOAD PROFILE JSON
    fetch("data/profile.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Profile JSON could not be loaded");
            }

            return response.json();
        })
        .then(function (data) {

            // ABOUT DESCRIPTION
            const aboutDescription =
                document.getElementById("aboutDescription");

            if (aboutDescription && data.about) {
                aboutDescription.textContent = data.about;
            }

            // SKILLS (only if a #skillsContainer element exists)
            if (Array.isArray(data.skills)) {
                const skillsContainer =
                    document.getElementById("skillsContainer");

                if (skillsContainer) {
                    skillsContainer.innerHTML = "";

                    data.skills.forEach(function (skill) {
                        const card = document.createElement("div");
                        card.className = "skill-card";

                        const icon = document.createElement("span");
                        icon.textContent = skill.icon || "💻";

                        const heading = document.createElement("h3");
                        heading.textContent = skill.name || "";

                        const description = document.createElement("p");
                        description.textContent = skill.category || "";

                        card.append(icon, heading, description);
                        skillsContainer.appendChild(card);
                    });
                }
            }

            // FEATURED PROJECTS - BOLD BANNER + 3D CARDS
            if (Array.isArray(data.projects)) {
                const projectsContainer =
                    document.getElementById("projectsContainer");

                if (projectsContainer) {
                    projectsContainer.innerHTML = "";

                    data.projects.forEach(function (project, index) {
                        const article = document.createElement("article");
                        article.className = "project-card";

                        const banner = document.createElement("div");
                        banner.className =
                            "project-banner " +
                            (project.theme || "project-purple");

                        const bannerTop = document.createElement("div");
                        bannerTop.className = "project-banner-top";

                        const number = document.createElement("span");
                        number.textContent =
                            "PROJECT " + String(index + 1).padStart(2, "0");

                        const category = document.createElement("small");
                        category.textContent = project.category || "PROJECT";

                        bannerTop.append(number, category);
                        banner.appendChild(bannerTop);

                        if (project.image) {
                            const img = document.createElement("img");
                            img.src = project.image;
                            img.alt = (project.name || "Project") + " preview";
                            img.loading = "lazy";
                            img.addEventListener("error", function () {
                                img.remove();
                            });
                            banner.appendChild(img);
                        }

                        const icon = document.createElement("div");
                        icon.className = "project-banner-icon";
                        icon.textContent = project.icon || "💻";
                        banner.appendChild(icon);

                        const heading = document.createElement("h3");
                        heading.textContent = project.name || "Untitled Project";

                        const description = document.createElement("p");
                        description.textContent =
                            project.description || "Project description";

                        const tags = document.createElement("div");
                        tags.className = "project-tags";

                        (project.technologies || []).forEach(function (tech) {
                            const tag = document.createElement("span");
                            tag.textContent = tech;
                            tags.appendChild(tag);
                        });

                        const link = document.createElement("a");
                        link.className = "project-link";
                        link.textContent = "View Project ↗";

                        const validUrl =
                            /^https:\/\/(github\.com|www\.github\.com)\//i
                                .test(project.link || "");

                        if (validUrl) {
                            link.href = project.link;
                            link.target = "_blank";
                            link.rel = "noopener noreferrer";
                        } else {
                            link.href = "#contact";
                        }

                        article.append(
                            banner,
                            heading,
                            description,
                            tags,
                            link
                        );

                        projectsContainer.appendChild(article);
                    });

                    initializeProjectCards();
                }
            }

            initializeSkills();

        })
        .catch(function (error) {
            console.warn("Using default portfolio content:", error.message);
            initializeSkills();
        });

    // 5. SKILLS DASHBOARD ANIMATION
    function initializeSkills() {
        const dashboard = document.querySelector(".skills-dashboard");

        if (!dashboard || dashboard.dataset.animated === "true") {
            return;
        }

        function animateSkills() {
            if (dashboard.dataset.animated === "true") return;

            dashboard.dataset.animated = "true";
            dashboard.classList.add("is-visible");

            dashboard.querySelectorAll(
                ".skill-level-item, .skill-item"
            ).forEach(function (item) {
                const level = Math.min(
                    100,
                    Math.max(0, Number(item.dataset.level) || 0)
                );

                const fill = item.querySelector(
                    ".skill-level-fill, .skill-fill"
                );

                if (fill) {
                    fill.style.width = level + "%";
                }
            });

            const gauge = dashboard.querySelector(".skill-gauge");
            const number = dashboard.querySelector(".gauge-number");
            const progress = dashboard.querySelector(
                ".gauge-value, .gauge-progress"
            );

            if (!gauge || !number || !progress) return;

            const value = Math.min(
                100,
                Math.max(0, Number(gauge.dataset.progress) || 0)
            );

            const circumference = 236;
            const duration = 1800;

            progress.style.strokeDashoffset =
                circumference - (circumference * value / 100);

            const start = performance.now();

            function updateCounter(now) {
                const elapsed = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - elapsed, 3);

                number.textContent = Math.round(value * eased);

                if (elapsed < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }

            requestAnimationFrame(updateCounter);
        }

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(function (entries) {
                if (entries.some(function (entry) { return entry.isIntersecting; })) {
                    animateSkills();
                    observer.disconnect();
                }
            }, { threshold: 0.2 });

            observer.observe(dashboard);
        } else {
            animateSkills();
        }
    }

    // 6. FEATURED PROJECTS - 3D TILT EFFECT
    function initializeProjectCards() {
        const cards = document.querySelectorAll(".project-card");

        cards.forEach(function (card) {
            if (card.dataset.tiltReady === "true") return;
            card.dataset.tiltReady = "true";

            card.addEventListener("mousemove", function (event) {
                if (window.innerWidth <= 768) return;

                const rect = card.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX = ((y / rect.height) - 0.5) * -14;
                const rotateY = ((x / rect.width) - 0.5) * 14;

                card.style.transform =
                    "perspective(800px) rotateX(" +
                    rotateX.toFixed(2) + "deg) rotateY(" +
                    rotateY.toFixed(2) + "deg) translateY(-8px) scale3d(1.02, 1.02, 1.02)";
            });

            card.addEventListener("mouseleave", function () {
                card.style.transform =
                    "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale3d(1, 1, 1)";
            });
        });
    }

    initializeProjectCards();

    // 7. VIDEO ERROR HANDLING
    const introVideo = document.getElementById("introVideo");
    const videoError = document.getElementById("videoError");

    if (introVideo && videoError) {
        introVideo.addEventListener("error", function () {
            videoError.hidden = false;
        });
    }

    // 8. CONTACT FORM - EMAIL COMPOSER
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameInput = document.getElementById("contactName");
            const emailInput = document.getElementById("contactEmail");
            const messageInput = document.getElementById("contactMessage");

            const name = nameInput ? nameInput.value.trim() : "";
            const email = emailInput ? emailInput.value.trim() : "";
            const message = messageInput ? messageInput.value.trim() : "";

            if (!name || !email || !message) {
                return;
            }

            const recipient = "dhamodharandhamu479@gmail.com";
            const subject = encodeURIComponent("Portfolio Contact - " + name);
            const body = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            window.location.href =
                "mailto:" + recipient +
                "?subject=" + subject +
                "&body=" + body;
        });
    }

});
