
/* ==========================================
   DHAMODHARAN PORTFOLIO - JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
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

    // TYPING ANIMATION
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
                typingText.textContent =
                    currentRole.substring(0, charIndex + 1);

                charIndex++;

                if (charIndex === currentRole.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1300);
                    return;
                }
            } else {
                typingText.textContent =
                    currentRole.substring(0, charIndex - 1);

                charIndex--;

                if (charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }

            setTimeout(typeEffect, deleting ? 45 : 90);
        }

        typeEffect();
    }

    // CURRENT YEAR
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // LOAD PROFILE JSON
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

            // SKILLS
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
                        heading.textContent = skill.name;

                        const description = document.createElement("p");
                        description.textContent = skill.category || "";

                        card.append(icon, heading, description);
                        skillsContainer.appendChild(card);
                    });
                }
            }

            // PROJECTS
            if (Array.isArray(data.projects)) {
                const projectsContainer =
                    document.getElementById("projectsContainer");

                if (projectsContainer) {
                    projectsContainer.innerHTML = "";

                    data.projects.forEach(function (project, index) {

                        const article = document.createElement("article");
                        article.className = "project-card";

                        const visual = document.createElement("div");
                        visual.className =
                            "project-visual " +
                            (project.theme || "project-purple");

                        const icon = document.createElement("span");
                        icon.textContent = project.icon || "💻";

                        const number = document.createElement("small");
                        number.textContent =
                            String(index + 1).padStart(2, "0") +
                            " / " + (project.category || "PROJECT");

                        visual.append(icon, number);

                        const info = document.createElement("div");
                        info.className = "project-info";

                        const heading = document.createElement("h3");
                        heading.textContent = project.name;

                        const description = document.createElement("p");
                        description.textContent = project.description;

                        const tags = document.createElement("div");
                        tags.className = "project-tags";

                        (project.technologies || []).forEach(function (tech) {
                            const tag = document.createElement("span");
                            tag.textContent = tech;
                            tags.appendChild(tag);
                        });

                        const link = document.createElement("a");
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

                        info.append(
                            heading,
                            description,
                            tags,
                            link
                        );

                        article.append(visual, info);
                        projectsContainer.appendChild(article);
                    });
                }
            }

        })
        .catch(function (error) {
            console.warn("Using default portfolio content:", error.message);
        });

    // VIDEO ERROR HANDLING
    const introVideo = document.getElementById("introVideo");
    const videoError = document.getElementById("videoError");

    if (introVideo && videoError) {
        introVideo.addEventListener("error", function () {
            videoError.hidden = false;
        });
    }

    // CONTACT FORM - EMAIL COMPOSER
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("contactName").value.trim();

            const email =
                document.getElementById("contactEmail").value.trim();

            const message =
                document.getElementById("contactMessage").value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            const recipient = "dhamodharandhamu479@gmail.com";

            if (recipient === "dhamodharandhamu479@gmail.com") {
                alert("Please update your email address in app.js first.");
                return;
            }

            const subject = encodeURIComponent(
                "Portfolio Contact - " + name
            );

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

/* =========================================
   DHAMU.DEV - SKILLS DASHBOARD ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const dashboard = document.querySelector(".skills-dashboard");

    if (!dashboard) return;

    let animated = false;

    function animateSkills() {

        if (animated) return;

        animated = true;
        dashboard.classList.add("is-visible");

        // Animate horizontal skill bars
        document.querySelectorAll(
            ".skills-dashboard .skill-item"
        ).forEach(function (item) {

            const level = Number(item.dataset.level) || 0;
            const fill = item.querySelector(".skill-fill");

            if (fill) {
                fill.style.width = Math.min(100, Math.max(0, level)) + "%";
            }
        });

        // Animate circular gauge
        const gauge = dashboard.querySelector(".skill-gauge");
        const number = dashboard.querySelector(".gauge-number");
        const progress = dashboard.querySelector(".gauge-progress");

        if (gauge && number && progress) {

            const value = Number(gauge.dataset.progress) || 0;
            const safeValue = Math.min(100, Math.max(0, value));

            const circumference = 236;

            progress.style.strokeDashoffset =
                circumference - (circumference * safeValue / 100);

            let current = 0;

            const counter = setInterval(function () {

                current++;

                number.textContent = current;

                if (current >= safeValue) {
                    clearInterval(counter);
                }

            }, 1800 / Math.max(safeValue, 1));
        }
    }

    // Start animation when dashboard enters screen
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    animateSkills();
                    observer.disconnect();
                }

            });

        }, {
            threshold: 0.2
        });

        observer.observe(dashboard);

    } else {
        animateSkills();
    }

});

/* ===== SKILLS DASHBOARD ANIMATION ===== */

document.addEventListener("DOMContentLoaded", () => {

    const dashboard = document.querySelector(".skills-dashboard");

    if (!dashboard) return;

    let started = false;

    function startSkillAnimation() {

        if (started) return;
        started = true;

        dashboard.classList.add("is-visible");

        // Animate skill progress bars
        dashboard.querySelectorAll(".skill-level-item")
            .forEach(item => {

                const level = Math.min(
                    100,
                    Math.max(0, Number(item.dataset.level) || 0)
                );

                const fill = item.querySelector(".skill-level-fill");

                if (fill) {
                    fill.style.width = level + "%";
                }
            });

        // Animate circular progress
        const gauge = dashboard.querySelector(".skill-gauge");
        const number = dashboard.querySelector(".gauge-number");
        const progress = dashboard.querySelector(".gauge-value");

        if (!gauge || !number || !progress) return;

        const value = Math.min(
            100,
            Math.max(0, Number(gauge.dataset.progress) || 0)
        );

        const circumference = 236;

        progress.style.strokeDashoffset =
            circumference - (circumference * value / 100);

        const duration = 1800;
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

        const observer = new IntersectionObserver(entries => {

            if (entries.some(entry => entry.isIntersecting)) {
                startSkillAnimation();
                observer.disconnect();
            }

        }, { threshold: 0.2 });

        observer.observe(dashboard);

    } else {
        startSkillAnimation();
    }

});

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

            // SKILLS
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

            // FEATURED PROJECTS - SIMPLE CARDS
            if (Array.isArray(data.projects)) {
                const projectsContainer =
                    document.getElementById("projectsContainer");

                if (projectsContainer) {
                    projectsContainer.innerHTML = "";

                    data.projects.forEach(function (project, index) {

                        const article = document.createElement("article");
                        article.className = "project-card";

                        // Project number
                        const number = document.createElement("span");
                        number.className = "project-number";
                        number.textContent =
                            "PROJECT " + String(index + 1).padStart(2, "0");

                        // Project icon
                        const icon = document.createElement("div");
                        icon.className = "project-icon";
                        icon.textContent = project.icon || "💻";

                        // Project title
                        const heading = document.createElement("h3");
                        heading.textContent = project.name || "Untitled Project";

                        // Project description
                        const description = document.createElement("p");
                        description.textContent =
                            project.description || "Project description";

                        // Technology tags
                        const tags = document.createElement("div");
                        tags.className = "project-tags";

                        (project.technologies || []).forEach(function (tech) {
                            const tag = document.createElement("span");
                            tag.textContent = tech;
                            tags.appendChild(tag);
                        });

                        // Project link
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
                            number,
                            icon,
                            heading,
                            description,
                            tags,
                            link
                        );

                        projectsContainer.appendChild(article);
                    });

                    // Re-enable 3D card interaction after loading projects
                    initializeProjectCards();
                }
            }

            // Start skill animation after profile content is loaded
            initializeSkills();

        })
        .catch(function (error) {
            console.warn("Profile loading:", error.message);
            initializeSkills();
        });

    // 5. SKILLS DASHBOARD ANIMATION
    function initializeSkills() {

        const dashboard =
            document.querySelector(".skills-dashboard");

        if (!dashboard || dashboard.dataset.animated === "true") {
            return;
        }

        function animateSkills() {

            if (dashboard.dataset.animated === "true") return;

            dashboard.dataset.animated = "true";
            dashboard.classList.add("is-visible");

            // Supports both existing skill HTML structures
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

            // Circular gauge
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

                if (entries.some(entry => entry.isIntersecting)) {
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

                const rotateX = ((y / rect.height) - 0.5) * -8;
                const rotateY = ((x / rect.width) - 0.5) * 8;

                card.style.transform =
                    "perspective(900px) rotateX(" +
                    rotateX + "deg) rotateY(" +
                    rotateY + "deg) translateY(-5px)";
            });

            card.addEventListener("mouseleave", function () {
                card.style.transform =
                    "perspective(900px) rotateX(0deg) rotateY(0deg)";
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

    // 8. CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("contactName")?.value.trim();

            const email =
                document.getElementById("contactEmail")?.value.trim();

            const message =
                document.getElementById("contactMessage")?.value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            const recipient = "dhamodharandhamu479@gmail.com";

            const subject = encodeURIComponent(
                "Portfolio Contact - " + name
            );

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



