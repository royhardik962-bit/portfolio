document.addEventListener("DOMContentLoaded", () => {
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    const loader = document.querySelector(".loader");
    const loaderBar = document.querySelector(".loader-bar");
    const heroMarquee = document.querySelector(".hero-marquee");
    const heroPortrait = document.querySelector(".hero-portrait");
    const navbar = document.querySelector(".navbar");
    const heroBadges = document.querySelector(".hero-badges");
    const heroIntro = document.querySelector(".hero-intro");
    const scrollIndicator = document.querySelector(".scroll-indicator");

    // Fast, crisp loader & hero entrance
    const tl = gsap.timeline();

    tl.to(loaderBar, {
        width: "100%",
        duration: 0.75,
        ease: "power3.inOut"
    })
    .to(loader, {
        yPercent: -100,
        duration: 0.65,
        ease: "power4.inOut",
        onComplete: () => {
            if (loader) loader.style.display = "none";
        }
    })
    .to(navbar, {
        opacity: 1,
        duration: 0.7,
        ease: "power3.out"
    }, "-=0.25")
    .to(heroMarquee, {
        opacity: 1,
        duration: 0.85,
        ease: "power2.out"
    }, "-=0.5")
    .fromTo(
        heroPortrait,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
        "-=0.75"
    )
    .fromTo(
        [heroBadges, heroIntro],
        { y: 20, opacity: 0 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.65, ease: "power3.out" },
        "-=0.85"
    )
    .to(
        scrollIndicator,
        { opacity: 1, duration: 0.45 },
        "-=0.35"
    );

    // Subtle scroll-linked parallax on desktop only (marquee moves slower than portrait)
    const mm = gsap.matchMedia();
    mm.add("(min-width: 769px)", () => {
        gsap.set(heroPortrait, { xPercent: -50, left: "50%" });

        gsap.to(heroMarquee, {
            y: 70,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.6
            }
        });

        gsap.to(heroPortrait, {
            y: -45,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.6
            }
        });
    });

    // Crisp fade-up viewport reveals using IntersectionObserver
    const revealEls = document.querySelectorAll(".reveal-up");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Navbar scroll-spy active link indicator
    const navLinks = document.querySelectorAll(".nav-center .nav-link");
    const spySections = document.querySelectorAll("section[id]");

    if ("IntersectionObserver" in window && navLinks.length && spySections.length) {
        const spyObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");
                        navLinks.forEach((link) => {
                            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
        );
        spySections.forEach((sec) => {
            if (sec.id !== "top") spyObserver.observe(sec);
        });
    }

    // Mobile Menu Toggle
    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-menu a");

    if (hamburger && mobileMenu) {
        hamburger.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("active");
            hamburger.classList.toggle("is-open", isOpen);
            hamburger.setAttribute("aria-expanded", String(isOpen));
        });

        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                hamburger.classList.remove("is-open");
                hamburger.setAttribute("aria-expanded", "false");
            });
        });
    }

    // One-click Copy Email Button with Toast
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const copyToast = document.getElementById("copyToast");
    let toastTimer;

    if (copyEmailBtn) {
        const copyLabel = copyEmailBtn.querySelector(".copy-label");
        const email = copyEmailBtn.dataset.email || "hello@example.com";
        const defaultText = copyLabel ? copyLabel.textContent : "";

        copyEmailBtn.addEventListener("click", async () => {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const temp = document.createElement("textarea");
                    temp.value = email;
                    temp.style.position = "fixed";
                    temp.style.opacity = "0";
                    document.body.appendChild(temp);
                    temp.select();
                    document.execCommand("copy");
                    document.body.removeChild(temp);
                }

                copyEmailBtn.classList.add("copied");
                if (copyLabel) copyLabel.textContent = "Copied!";
                if (copyToast) copyToast.classList.add("show");

                clearTimeout(toastTimer);
                toastTimer = setTimeout(() => {
                    copyEmailBtn.classList.remove("copied");
                    if (copyLabel) copyLabel.textContent = defaultText;
                    if (copyToast) copyToast.classList.remove("show");
                }, 2200);
            } catch (err) {
                if (copyToast) {
                    copyToast.textContent = `Email: ${email}`;
                    copyToast.classList.add("show");
                }
            }
        });
    }

    // Start a Conversation Button focuses the message form smoothly
    const startConvBtn = document.getElementById("startConvBtn");
    const contactFormWrap = document.getElementById("contactFormWrap");
    const nameInput = document.getElementById("name");

    if (startConvBtn && contactFormWrap) {
        startConvBtn.addEventListener("click", () => {
            contactFormWrap.scrollIntoView({ behavior: "smooth", block: "center" });
            setTimeout(() => {
                if (nameInput) nameInput.focus({ preventScroll: true });
            }, 450);
        });
    }

    // 3D interactive tilt + glass glare on Capabilities cards (desktop pointer only)
    const tiltCards = document.querySelectorAll(".service-card[data-tilt]");
    if (tiltCards.length && window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
        tiltCards.forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                const rotY = (px - 0.5) * 11;
                const rotX = (0.5 - py) * 11;

                card.style.transition = "transform 0.12s ease-out, box-shadow 0.35s ease, border-color 0.35s ease, background-color 0.35s ease";
                card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px)`;
                card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
                card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
            });

            card.addEventListener("mouseleave", () => {
                card.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease, border-color 0.35s ease, background-color 0.35s ease";
                card.style.transform = "";
            });
        });
    }

    // Bento Cards: Mouse-tracked spotlight + interactive Case Study Modal
    const bentoCards = document.querySelectorAll(".bento-card");
    if (bentoCards.length && window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
        bentoCards.forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
                card.style.setProperty("--my", `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
            });
        });
    }

    const CASE_STUDIES = {
        menuflow: {
            tag: "CASE STUDY 01 · HOSPITALITY SAAS",
            title: "MenuFlow — QR Menu & Live Order System",
            summary: "A contactless QR ordering and real-time kitchen ticket platform built for busy cafes and boutique restaurants.",
            metrics: [
                { val: "1.4s", label: "Menu Load" },
                { val: "35%", label: "Faster Turnover" },
                { val: "0", label: "App Downloads" }
            ],
            challenge: "Guests waited 8–12 minutes for paper menus and bill splitting during peak hours, slowing down table turnover.",
            solution: "Built a mobile-first QR menu with instant cart sync, live kitchen order board, and one-tap UPI/card checkout.",
            prefill: "Hi Hardik, I'd love to build a QR ordering / SaaS web app similar to MenuFlow."
        },
        garva: {
            tag: "CASE STUDY 02 · AI AUTOMATION",
            title: "Garva AI — Review & Customer Automation",
            summary: "An AI-powered reputation and customer feedback engine that analyzes sentiment and drafts on-brand replies automatically.",
            metrics: [
                { val: "4.8★", label: "Avg Rating Lift" },
                { val: "10×", label: "Faster Replies" },
                { val: "24/7", label: "Auto Monitoring" }
            ],
            challenge: "Business owners lacked time to read hundreds of reviews and respond consistently in their brand voice.",
            solution: "Created a smart dashboard that summarizes weekly guest sentiment and auto-generates tailored, human-sounding responses.",
            prefill: "Hi Hardik, I'm interested in an AI automation tool like Garva AI for my business."
        }
    };

    const pmOverlay = document.getElementById("projectModalOverlay");
    const pmClose = document.getElementById("pmClose");
    const pmTag = document.getElementById("pmTag");
    const pmTitle = document.getElementById("pmTitle");
    const pmSummary = document.getElementById("pmSummary");
    const pmMetrics = document.getElementById("pmMetrics");
    const pmChallenge = document.getElementById("pmChallenge");
    const pmSolution = document.getElementById("pmSolution");
    const pmBuildSimilar = document.getElementById("pmBuildSimilar");
    let activePrefill = "";

    const openProjectModal = (key) => {
        const data = CASE_STUDIES[key];
        if (!data || !pmOverlay) return;
        pmTag.textContent = data.tag;
        pmTitle.textContent = data.title;
        pmSummary.textContent = data.summary;
        pmChallenge.textContent = data.challenge;
        pmSolution.textContent = data.solution;
        activePrefill = data.prefill;
        pmMetrics.innerHTML = data.metrics
            .map((m) => `<div class="pm-metric"><strong>${m.val}</strong><span>${m.label}</span></div>`)
            .join("");
        pmOverlay.classList.add("open");
        pmOverlay.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closeProjectModal = () => {
        if (!pmOverlay) return;
        pmOverlay.classList.remove("open");
        pmOverlay.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    document.querySelectorAll(".project-modal-trigger").forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
    });

    pmClose?.addEventListener("click", closeProjectModal);
    pmOverlay?.addEventListener("click", (e) => {
        if (e.target === pmOverlay) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && pmOverlay?.classList.contains("open")) closeProjectModal();
    });

    pmBuildSimilar?.addEventListener("click", () => {
        closeProjectModal();
        const msgBox = document.getElementById("message");
        if (msgBox && activePrefill) msgBox.value = activePrefill;
        if (contactFormWrap) {
            contactFormWrap.scrollIntoView({ behavior: "smooth", block: "center" });
            setTimeout(() => nameInput?.focus({ preventScroll: true }), 500);
        }
    });

    // Contact Form Submission (Flask backend)
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);

            try {
                const response = await fetch("/contact", {
                    method: "POST",
                    body: formData
                });
                const result = await response.json();

                if (result.status === "success") {
                    formStatus.textContent = result.message;
                    formStatus.className = "form-status success";
                    contactForm.reset();
                } else {
                    formStatus.textContent = result.message;
                    formStatus.className = "form-status error";
                }
            } catch (error) {
                formStatus.textContent = "Something went wrong. Please try again.";
                formStatus.className = "form-status error";
            }
        });
    }
});
