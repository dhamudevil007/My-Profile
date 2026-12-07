/* =========================================================
   LUXURY DARK × CINEMATIC × MINIMAL PORTFOLIO SCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. GLASS NAVBAR SCROLL STATE
    const navbar = document.getElementById("navbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            navbar.classList.toggle("scrolled", window.scrollY > 24);
        }, { passive: true });
    }

   // 14. LINK OPEN-TO-CLOSE SESSION ANIMATION
    const linkTransitionBar = document.getElementById("linkTransitionBar");
    const linkSessionBackdrop = document.getElementById("linkSessionBackdrop");
    const linkSessionTitle = document.getElementById("linkSessionTitle");
    const linkSessionUrl = document.getElementById("linkSessionUrl");
    const linkSessionFrame = document.getElementById("linkSessionFrame");
    const linkSessionExternal = document.getElementById("linkSessionExternal");
    const closeLinkSessionBtn = document.getElementById("closeLinkSessionBtn");

    let activeLinkAnchor = null;

    function startLinkSessionBar() {
        if (!linkTransitionBar) return;
        linkTransitionBar.classList.remove("is-closing", "is-session-active", "is-running");
        void linkTransitionBar.offsetWidth;
        linkTransitionBar.classList.add("is-running");

        requestAnimationFrame(function () {
            linkTransitionBar.classList.add("is-session-active");
        });
    }

    function stopLinkSessionBar() {
        if (!linkTransitionBar) return;
        linkTransitionBar.classList.remove("is-running", "is-session-active");
        linkTransitionBar.classList.add("is-closing");
        setTimeout(function () {
            linkTransitionBar.classList.remove("is-closing");
        }, 320);
    }

    function closeLinkSession() {
        if (activeLinkAnchor) {
            activeLinkAnchor.classList.remove("link-session-open");
            activeLinkAnchor = null;
        }
        if (linkSessionFrame) {
            linkSessionFrame.src = "about:blank";
        }
        if (linkSessionBackdrop) {
            linkSessionBackdrop.hidden = true;
        }
        stopLinkSessionBar();
    }

    function openExternalLinkSession(anchor) {
        const href = anchor.getAttribute("href") || "";
        if (!linkSessionBackdrop || !href) return;

        if (activeLinkAnchor) {
            activeLinkAnchor.classList.remove("link-session-open");
        }
        activeLinkAnchor = anchor;
        activeLinkAnchor.classList.add("link-session-open");

        const label = (anchor.textContent || "External Link").replace("↗", "").trim();
        if (linkSessionTitle) linkSessionTitle.textContent = "Session Active · " + label;
        if (linkSessionUrl) linkSessionUrl.textContent = href;
        if (linkSessionExternal) linkSessionExternal.href = href;
        if (linkSessionFrame) linkSessionFrame.src = href;

        linkSessionBackdrop.hidden = false;
        startLinkSessionBar();
        closeLinkSessionBtn?.focus();
    }

    document.addEventListener("click", function (event) {
        const anchor = event.target.closest("a[href]");
        if (!anchor) return;
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const href = (anchor.getAttribute("href") || "").trim();
        if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
            return;
        }

        if (anchor.id === "linkSessionExternal") {
            startLinkSessionBar();
            return;
        }

        event.preventDefault();
        openExternalLinkSession(anchor);
    });

    closeLinkSessionBtn?.addEventListener("click", closeLinkSession);
    linkSessionBackdrop?.addEventListener("click", function (event) {
        if (event.target === linkSessionBackdrop) {
            closeLinkSession();
        }
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && linkSessionBackdrop && !linkSessionBackdrop.hidden) {
            closeLinkSession();
        }
    });

   // PROJECT FILTERING & DETAIL MODAL
const filterButtons = document.querySelectorAll(".filter-btn");
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const modalLink = document.getElementById("modalLink");

function applyProjectFilter(filterValue) {
    const cards = document.querySelectorAll("#projectsContainer .project-card");
    cards.forEach(function (card) {
        if (filterValue === "all") {
            card.hidden = false;
            return;
        }
        const tagsText = (card.dataset.filterTags || "").toLowerCase();
        const matches =
            (filterValue === "csharp" && (tagsText.includes("c#") || tagsText.includes(".net") || tagsText.includes("asp.net"))) ||
            (filterValue === "sql" && tagsText.includes("sql")) ||
            (filterValue === "frontend" && (tagsText.includes("html") || tagsText.includes("css") || tagsText.includes("javascript") || tagsText.includes("jquery")));

        card.hidden = !matches;
    });
}

filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        applyProjectFilter(btn.dataset.filter || "all");
    });
});

function openProjectModal(card) {
    if (!projectModal || !card) return;
    if (modalCategory) modalCategory.textContent = card.dataset.category || "PROJECT";
    if (modalTitle) modalTitle.textContent = card.querySelector("h3")?.textContent || "Project";
    if (modalDescription) modalDescription.textContent = card.querySelector("p")?.textContent || "";

    if (modalTags) {
        modalTags.innerHTML = "";
        card.querySelectorAll(".project-tags span").forEach(function (tag) {
            const pill = document.createElement("span");
            pill.textContent = tag.textContent;
            modalTags.appendChild(pill);
        });
    }

    const sourceLink = card.querySelector("a.project-link");
    if (modalLink && sourceLink) {
        modalLink.href = sourceLink.href;
        if (sourceLink.target === "_blank") {
            modalLink.target = "_blank";
            modalLink.rel = "noopener noreferrer";
        } else {
            modalLink.removeAttribute("target");
            modalLink.removeAttribute("rel");
        }
    }

    projectModal.hidden = false;
}

function closeProjectModal() {
    if (projectModal) projectModal.hidden = true;
}

document.getElementById("projectsContainer")?.addEventListener("click", function (event) {
    if (event.target.closest("a.project-link")) return;
    const card = event.target.closest(".project-card");
    if (card) openProjectModal(card);
});

modalClose?.addEventListener("click", closeProjectModal);
projectModal?.addEventListener("click", function (event) {
    if (event.target === projectModal) closeProjectModal();
});
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && projectModal && !projectModal.hidden) {
        closeProjectModal();
    }
});

// ONE-CLICK COPY EMAIL
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
        const emailText = "dhamodharandhamu479@gmail.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(emailText).then(function () {
                copyEmailBtn.textContent = "Copied!";
                copyEmailBtn.classList.add("copied");
                setTimeout(function () {
                    copyEmailBtn.textContent = "Copy Email Address";
                    copyEmailBtn.classList.remove("copied");
                }, 1800);
            });
        }
    });
}

    // 2. MOBILE NAVIGATION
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

    // 3. TYPING EFFECT
    const typingText = document.getElementById("typingText");
    if (typingText) {
        const phrases = [
            "C# & .NET Systems",
            "ASP.NET MVC Web Apps",
            "SQL Server Workflows",
            "Clean Digital Craft"
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const current = phrases[phraseIndex];

            if (!deleting) {
                charIndex++;
                typingText.textContent = current.substring(0, charIndex);

                if (charIndex === current.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1400);
                    return;
                }
            } else {
                charIndex--;
                typingText.textContent = current.substring(0, charIndex);

                if (charIndex === 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                }
            }

            setTimeout(typeEffect, deleting ? 42 : 85);
        }

        typeEffect();
    }

    // 4. INTERACTIVE 3D HERO TILT
    const heroStage = document.getElementById("hero3DStage");
    const hero3DCard = document.getElementById("hero3DCard");

    if (heroStage && hero3DCard) {
        const floatingCards = hero3DCard.querySelectorAll(".floating-card");

        heroStage.addEventListener("mousemove", function (event) {
            if (window.innerWidth <= 980) return;

            const rect = heroStage.getBoundingClientRect();
            const nx = ((event.clientX - rect.left) / rect.width) - 0.5;
            const ny = ((event.clientY - rect.top) / rect.height) - 0.5;

            const rotateY = nx * 16;
            const rotateX = ny * -14;

            hero3DCard.style.transform =
                "rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg)";

            floatingCards.forEach(function (badge) {
                const depth = Number(badge.dataset.depth) || 16;
                const moveX = (-nx * depth).toFixed(1);
                const moveY = (-ny * depth).toFixed(1);
                badge.style.transform = "translate3d(" + moveX + "px, " + moveY + "px, 28px)";
            });
        });

        heroStage.addEventListener("mouseleave", function () {
            hero3DCard.style.transform = "rotateX(0deg) rotateY(0deg)";
            floatingCards.forEach(function (badge) {
                badge.style.transform = "translate3d(0px, 0px, 0px)";
            });
        });
    }

    // 5. CURRENT YEAR
    const currentYear = document.getElementById("currentYear");
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // 6. SMOOTH SCROLL REVEAL
    function observeReveals() {
        const items = document.querySelectorAll(".reveal-item");

        if (!("IntersectionObserver" in window)) {
            items.forEach(function (el) { el.classList.add("is-revealed"); });
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14 });

        items.forEach(function (el) {
            if (!el.classList.contains("is-revealed")) {
                observer.observe(el);
            }
        });
    }

    observeReveals();

    // 7. LOAD PROFILE JSON
    fetch("data/profile.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Profile JSON could not be loaded");
            }
            return response.json();
        })
        .then(function (data) {
            const aboutDescription = document.getElementById("aboutDescription");
            if (aboutDescription && data.about) {
                aboutDescription.textContent = data.about;
            }

            if (Array.isArray(data.projects)) {
                const projectsContainer = document.getElementById("projectsContainer");
                if (projectsContainer) {
                    projectsContainer.innerHTML = "";

                    data.projects.forEach(function (project, index) {
                        const article = document.createElement("article");
                        article.className = "project-card reveal-item";

                        const banner = document.createElement("div");
                        banner.className = "project-banner " + (project.theme || "project-purple");

                        const bannerTop = document.createElement("div");
                        bannerTop.className = "project-banner-top";

                        const number = document.createElement("span");
                        number.textContent = "PROJECT " + String(index + 1).padStart(2, "0");

                        const category = document.createElement("small");
                        category.textContent = project.category || "PROJECT";

                        bannerTop.append(number, category);
                        banner.appendChild(bannerTop);

                        if (project.image) {
                            const img = document.createElement("img");
                            img.src = project.image;
                            img.alt = (project.name || "Project") + " preview";
                            img.loading = "lazy";
                            img.addEventListener("error", function () { img.remove(); });
                            banner.appendChild(img);
                        }

                        const icon = document.createElement("div");
                        icon.className = "project-banner-icon";
                        icon.textContent = project.icon || "✦";
                        banner.appendChild(icon);

                        const heading = document.createElement("h3");
                        heading.textContent = project.name || "Untitled Project";

                        const description = document.createElement("p");
                        description.textContent = project.description || "Project description";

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

                        const validUrl = /^https:\/\/(github\.com|www\.github\.com)\//i.test(project.link || "");
                        if (validUrl) {
                            link.href = project.link;
                            link.target = "_blank";
                            link.rel = "noopener noreferrer";
                        } else {
                            link.href = "#contact";
                        }

                        article.append(banner, heading, description, tags, link);
                        projectsContainer.appendChild(article);
                    });

                    observeReveals();
                    initializeProjectCards();
                }
            }

            initializeSkills();
        })
        .catch(function (error) {
            console.warn("Using fallback content:", error.message);
            initializeSkills();
        });

    // 8. SKILLS DASHBOARD ANIMATION
    function initializeSkills() {
        const dashboard = document.querySelector(".skills-dashboard");
        if (!dashboard || dashboard.dataset.animated === "true") return;

        function animateSkills() {
            if (dashboard.dataset.animated === "true") return;
            dashboard.dataset.animated = "true";
            dashboard.classList.add("is-visible");

            dashboard.querySelectorAll(".skill-level-item").forEach(function (item) {
                const level = Math.min(100, Math.max(0, Number(item.dataset.level) || 0));
                const fill = item.querySelector(".skill-level-fill");
                if (fill) fill.style.width = level + "%";
            });

            const gauge = dashboard.querySelector(".skill-gauge");
            const number = dashboard.querySelector(".gauge-number");
            const progress = dashboard.querySelector(".gauge-value");
            if (!gauge || !number || !progress) return;

            const value = Math.min(100, Math.max(0, Number(gauge.dataset.progress) || 0));
            const circumference = 236;
            const duration = 1800;

            progress.style.strokeDashoffset = circumference - (circumference * value / 100);

            const start = performance.now();
            function updateCounter(now) {
                const elapsed = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - elapsed, 3);
                number.textContent = Math.round(value * eased);
                if (elapsed < 1) requestAnimationFrame(updateCounter);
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

    // 9. PROJECT CARD 3D TILT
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

                const rotateX = ((y / rect.height) - 0.5) * -10;
                const rotateY = ((x / rect.width) - 0.5) * 10;

                card.style.transform =
                    "perspective(900px) rotateX(" +
                    rotateX.toFixed(2) + "deg) rotateY(" +
                    rotateY.toFixed(2) + "deg) translateY(-6px)";
            });

            card.addEventListener("mouseleave", function () {
                card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
            });
        });
    }

    initializeProjectCards();

    // 10. VIDEO ERROR HANDLING
    const introVideo = document.getElementById("introVideo");
    const videoError = document.getElementById("videoError");
    if (introVideo && videoError) {
        introVideo.addEventListener("error", function () {
            videoError.hidden = false;
        });
    }

    // 11. CONTACT FORM
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("contactName")?.value.trim() || "";
            const email = document.getElementById("contactEmail")?.value.trim() || "";
            const message = document.getElementById("contactMessage")?.value.trim() || "";

            if (!name || !email || !message) return;

            const recipient = "dhamodharandhamu479@gmail.com";
            const subject = encodeURIComponent("Portfolio Inquiry - " + name);
            const body = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
        });
    }

});

/* =========================================================
   LUXURY DARK × VIOLET PORTFOLIO SCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. GLASS NAVBAR SCROLL STATE
    const navbar = document.getElementById("navbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            navbar.classList.toggle("scrolled", window.scrollY > 24);
        }, { passive: true });
    }

    // 2. MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 3. TYPING EFFECT
    const typingText = document.getElementById("typingText");
    if (typingText) {
        const phrases = [
            "C# & .NET Systems",
            "ASP.NET MVC Web Apps",
            "SQL Server Workflows",
            "Clean Digital Craft"
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const current = phrases[phraseIndex];

            if (!deleting) {
                charIndex++;
                typingText.textContent = current.substring(0, charIndex);

                if (charIndex === current.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1400);
                    return;
                }
            } else {
                charIndex--;
                typingText.textContent = current.substring(0, charIndex);

                if (charIndex === 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                }
            }

            setTimeout(typeEffect, deleting ? 42 : 85);
        }

        typeEffect();
    }

    // 4. INTERACTIVE 3D HERO TILT
    const heroStage = document.getElementById("hero3DStage");
    const hero3DCard = document.getElementById("hero3DCard");

    if (heroStage && hero3DCard) {
        const floatingCards = hero3DCard.querySelectorAll(".floating-card");

        heroStage.addEventListener("mousemove", function (event) {
            if (window.innerWidth <= 980) return;

            const rect = heroStage.getBoundingClientRect();
            const nx = ((event.clientX - rect.left) / rect.width) - 0.5;
            const ny = ((event.clientY - rect.top) / rect.height) - 0.5;

            const rotateY = nx * 16;
            const rotateX = ny * -14;

            hero3DCard.style.transform =
                "rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg)";

            floatingCards.forEach(function (badge) {
                const depth = Number(badge.dataset.depth) || 16;
                const moveX = (-nx * depth).toFixed(1);
                const moveY = (-ny * depth).toFixed(1);
                badge.style.transform = "translate3d(" + moveX + "px, " + moveY + "px, 28px)";
            });
        });

        heroStage.addEventListener("mouseleave", function () {
            hero3DCard.style.transform = "rotateX(0deg) rotateY(0deg)";
            floatingCards.forEach(function (badge) {
                badge.style.transform = "translate3d(0px, 0px, 0px)";
            });
        });
    }

    // 5. CURRENT YEAR
    const currentYear = document.getElementById("currentYear");
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // 6. SMOOTH SCROLL REVEAL
    function observeReveals() {
        const items = document.querySelectorAll(".reveal-item");

        if (!("IntersectionObserver" in window)) {
            items.forEach(function (el) { el.classList.add("is-revealed"); });
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14 });

        items.forEach(function (el) {
            if (!el.classList.contains("is-revealed")) {
                observer.observe(el);
            }
        });
    }

    observeReveals();

    // 7. PROJECT FILTERING & DETAIL MODAL
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectModal = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalClose");
    const modalCategory = document.getElementById("modalCategory");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalTags = document.getElementById("modalTags");
    const modalLink = document.getElementById("modalLink");

    let activeFilter = "all";

    function applyProjectFilter(filterValue) {
        activeFilter = filterValue;
        const cards = document.querySelectorAll("#projectsContainer .project-card");

        cards.forEach(function (card) {
            if (filterValue === "all") {
                card.hidden = false;
                return;
            }
            const tagsText = (card.dataset.filterTags || "").toLowerCase();
            const matches =
                (filterValue === "csharp" && (tagsText.includes("c#") || tagsText.includes(".net") || tagsText.includes("asp.net"))) ||
                (filterValue === "sql" && tagsText.includes("sql")) ||
                (filterValue === "frontend" && (tagsText.includes("html") || tagsText.includes("css") || tagsText.includes("javascript") || tagsText.includes("jquery")));

            card.hidden = !matches;
        });
    }

    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filterButtons.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            applyProjectFilter(btn.dataset.filter || "all");
        });
    });

    function openProjectModal(card) {
        if (!projectModal || !card) return;

        if (modalCategory) modalCategory.textContent = card.dataset.category || "PROJECT";
        if (modalTitle) modalTitle.textContent = card.querySelector("h3")?.textContent || "Project";
        if (modalDescription) modalDescription.textContent = card.querySelector("p")?.textContent || "";

        if (modalTags) {
            modalTags.innerHTML = "";
            card.querySelectorAll(".project-tags span").forEach(function (tag) {
                const pill = document.createElement("span");
                pill.textContent = tag.textContent;
                modalTags.appendChild(pill);
            });
        }

        const sourceLink = card.querySelector("a.project-link");
        if (modalLink && sourceLink) {
            modalLink.href = sourceLink.href;
            if (sourceLink.target === "_blank") {
                modalLink.target = "_blank";
                modalLink.rel = "noopener noreferrer";
            } else {
                modalLink.removeAttribute("target");
                modalLink.removeAttribute("rel");
            }
        }

        projectModal.hidden = false;
        modalClose?.focus();
    }

    function closeProjectModal() {
        if (projectModal) projectModal.hidden = true;
    }

    document.getElementById("projectsContainer")?.addEventListener("click", function (event) {
        if (event.target.closest("a.project-link")) return;
        const card = event.target.closest(".project-card");
        if (card) openProjectModal(card);
    });

    modalClose?.addEventListener("click", closeProjectModal);
    projectModal?.addEventListener("click", function (event) {
        if (event.target === projectModal) closeProjectModal();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && projectModal && !projectModal.hidden) {
            closeProjectModal();
        }
    });

    // 8. LOAD PROFILE JSON
    fetch("data/profile.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Profile JSON could not be loaded");
            }
            return response.json();
        })
        .then(function (data) {
            const aboutDescription = document.getElementById("aboutDescription");
            if (aboutDescription && data.about) {
                aboutDescription.textContent = data.about;
            }

            if (Array.isArray(data.projects)) {
                const projectsContainer = document.getElementById("projectsContainer");
                if (projectsContainer) {
                    projectsContainer.innerHTML = "";

                    data.projects.forEach(function (project, index) {
                        const article = document.createElement("article");
                        article.className = "project-card reveal-item";
                        article.dataset.category = project.category || "PROJECT";
                        article.dataset.filterTags = (project.technologies || []).join(" ");

                        const banner = document.createElement("div");
                        banner.className = "project-banner " + (project.theme || "project-purple");

                        const bannerTop = document.createElement("div");
                        bannerTop.className = "project-banner-top";

                        const number = document.createElement("span");
                        number.textContent = "PROJECT " + String(index + 1).padStart(2, "0");

                        const category = document.createElement("small");
                        category.textContent = project.category || "PROJECT";

                        bannerTop.append(number, category);
                        banner.appendChild(bannerTop);

                        if (project.image) {
                            const img = document.createElement("img");
                            img.src = project.image;
                            img.alt = (project.name || "Project") + " preview";
                            img.loading = "lazy";
                            img.addEventListener("error", function () { img.remove(); });
                            banner.appendChild(img);
                        }

                        const icon = document.createElement("div");
                        icon.className = "project-banner-icon";
                        icon.textContent = project.icon || "✦";
                        banner.appendChild(icon);

                        const heading = document.createElement("h3");
                        heading.textContent = project.name || "Untitled Project";

                        const description = document.createElement("p");
                        description.textContent = project.description || "Project description";

                        const tags = document.createElement("div");
                        tags.className = "project-tags";

                        (project.technologies || []).forEach(function (tech) {
                            const tag = document.createElement("span");
                            tag.textContent = tech;
                            tags.appendChild(tag);
                        });

                        const link = document.createElement("a");
                        link.className = "project-link";
                        link.textContent = "View Project →";

                        const validUrl = /^https:\/\/(github\.com|www\.github\.com)\//i.test(project.link || "");
                        if (validUrl) {
                            link.href = project.link;
                            link.target = "_blank";
                            link.rel = "noopener noreferrer";
                        } else {
                            link.href = "#contact";
                        }

                        article.append(banner, heading, description, tags, link);
                        projectsContainer.appendChild(article);
                    });

                    applyProjectFilter(activeFilter);
                    observeReveals();
                    initializeProjectCards();
                }
            }

            initializeSkills();
        })
        .catch(function (error) {
            console.warn("Using fallback content:", error.message);
            initializeSkills();
        });

    // 9. SKILLS DASHBOARD ANIMATION
    function initializeSkills() {
        const dashboard = document.querySelector(".skills-dashboard");
        if (!dashboard || dashboard.dataset.animated === "true") return;

        function animateSkills() {
            if (dashboard.dataset.animated === "true") return;
            dashboard.dataset.animated = "true";
            dashboard.classList.add("is-visible");

            dashboard.querySelectorAll(".skill-level-item").forEach(function (item) {
                const level = Math.min(100, Math.max(0, Number(item.dataset.level) || 0));
                const fill = item.querySelector(".skill-level-fill");
                if (fill) fill.style.width = level + "%";
            });

            const gauge = dashboard.querySelector(".skill-gauge");
            const number = dashboard.querySelector(".gauge-number");
            const progress = dashboard.querySelector(".gauge-value");
            if (!gauge || !number || !progress) return;

            const value = Math.min(100, Math.max(0, Number(gauge.dataset.progress) || 0));
            const circumference = 236;
            const duration = 1800;

            progress.style.strokeDashoffset = circumference - (circumference * value / 100);

            const start = performance.now();
            function updateCounter(now) {
                const elapsed = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - elapsed, 3);
                number.textContent = Math.round(value * eased);
                if (elapsed < 1) requestAnimationFrame(updateCounter);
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

    // 10. PROJECT CARD 3D TILT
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

                const rotateX = ((y / rect.height) - 0.5) * -10;
                const rotateY = ((x / rect.width) - 0.5) * 10;

                card.style.transform =
                    "perspective(900px) rotateX(" +
                    rotateX.toFixed(2) + "deg) rotateY(" +
                    rotateY.toFixed(2) + "deg) translateY(-6px)";
            });

            card.addEventListener("mouseleave", function () {
                card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
            });
        });
    }

    initializeProjectCards();

    // 11. VIDEO ERROR HANDLING
    const introVideo = document.getElementById("introVideo");
    const videoError = document.getElementById("videoError");
    if (introVideo && videoError) {
        introVideo.addEventListener("error", function () {
            videoError.hidden = false;
        });
    }

    // 12. ONE-CLICK COPY EMAIL
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", function () {
            const emailText = "dhamodharandhamu479@gmail.com";
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(emailText).then(function () {
                    copyEmailBtn.textContent = "Copied!";
                    copyEmailBtn.classList.add("copied");
                    setTimeout(function () {
                        copyEmailBtn.textContent = "Copy Email Address";
                        copyEmailBtn.classList.remove("copied");
                    }, 1800);
                });
            }
        });
    }

    // 13. CONTACT FORM
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("contactName")?.value.trim() || "";
            const email = document.getElementById("contactEmail")?.value.trim() || "";
            const message = document.getElementById("contactMessage")?.value.trim() || "";

            if (!name || !email || !message) return;

            const recipient = "dhamodharandhamu479@gmail.com";
            const subject = encodeURIComponent("Portfolio Inquiry - " + name);
            const body = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
        });
    }

});
// 15. AMBIENT CURSOR SPOTLIGHT, ACTIVE NAV & TOAST HELPER
    const cursorGlow = document.getElementById("cursorAmbientGlow");
    const portfolioToast = document.getElementById("portfolioToast");
    let toastTimer = null;

    function showPortfolioToast(message) {
        if (!portfolioToast) return;
        portfolioToast.textContent = message;
        portfolioToast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            portfolioToast.hidden = true;
        }, 2200);
    }

    if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        let glowRaf = null;
        let latestX = 0;
        let latestY = 0;

        document.addEventListener("mousemove", function (event) {
            latestX = event.clientX;
            latestY = event.clientY;
            document.body.classList.add("has-cursor-glow");

            if (!glowRaf) {
                glowRaf = requestAnimationFrame(function () {
                    cursorGlow.style.transform =
                        "translate3d(" + latestX + "px, " + latestY + "px, 0) translate(-50%, -50%)";
                    glowRaf = null;
                });
            }
        }, { passive: true });

        document.addEventListener("mouseleave", function () {
            document.body.classList.remove("has-cursor-glow");
        });
    }

    // Active section highlight in navbar
    const navAnchors = Array.from(document.querySelectorAll('#navbar nav a[href^="#"]:not(.nav-contact)'));
    const trackedSections = navAnchors
        .map(function (a) { return document.querySelector(a.getAttribute("href")); })
        .filter(Boolean);

    if (trackedSections.length && "IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                const id = "#" + entry.target.id;
                navAnchors.forEach(function (link) {
                    link.classList.toggle("is-active", link.getAttribute("href") === id);
                });
            });
        }, { rootMargin: "-35% 0px -50% 0px", threshold: 0 });

        trackedSections.forEach(function (sec) { sectionObserver.observe(sec); });
    }

    // Upgrade copy-email feedback with toast if present
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", function () {
            showPortfolioToast("Email copied to clipboard");
        });
    }
// 16. SCROLL-REACTIVE LIGHT EFFECT FROM PAGE OPEN
    const rootStyle = document.documentElement.style;
    let scrollLightRaf = null;

function updateScrollLight() {
        const scrollTop = window.scrollY || window.pageYOffset || 0;
        const docHeight = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, scrollTop / docHeight));
        const wave = Math.sin(progress * Math.PI);
        rootStyle.setProperty("--scroll-progress", progress.toFixed(4));
        rootStyle.setProperty("--scroll-wave", wave.toFixed(4));
        scrollLightRaf = null;
    }

    updateScrollLight();

    window.addEventListener("scroll", function () {
        if (!scrollLightRaf) {
            scrollLightRaf = requestAnimationFrame(updateScrollLight);
        }
    }, { passive: true });

    window.addEventListener("resize", function () {
        if (!scrollLightRaf) {
            scrollLightRaf = requestAnimationFrame(updateScrollLight);
        }
    }, { passive: true });
