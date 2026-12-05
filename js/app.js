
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
