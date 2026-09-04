document.addEventListener("DOMContentLoaded", () => {
    
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initial Setup
    const loader = document.querySelector('.loader');
    const loaderBar = document.querySelector('.loader-bar');
    const heroMarquee = document.querySelector('.hero-marquee');
    const heroPortrait = document.querySelector('.hero-portrait');
    const navbar = document.querySelector('.navbar');
    const heroBadges = document.querySelector('.hero-badges');
    const heroIntro = document.querySelector('.hero-intro');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    // Center portrait horizontally cleanly with GSAP
    gsap.set(heroPortrait, { xPercent: -50, left: "50%" });

    // Loader & Hero Entrance Animation Timeline
    const tl = gsap.timeline();

    tl.to(loaderBar, {
        width: '100%',
        duration: 1.2,
        ease: 'power3.inOut'
    })
    .to(loader, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut'
    })
    // Navbar enters
    .to(navbar, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
    }, "-=0.3")
    // Marquee enters
    .to(heroMarquee, {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
    }, "-=0.6")
    // Portrait rises smoothly from bottom into position (Layer 5)
    .fromTo(heroPortrait, 
        { y: 150, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.8, ease: 'power3.out' },
        "-=0.8"
    )
    // Foreground hero elements (badges & intro text) reveal
    .fromTo([heroBadges, heroIntro], 
        { y: 30, opacity: 0 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out' },
        "-=1.4"
    )
    .to(scrollIndicator, {
        opacity: 1,
        duration: 0.5
    }, "-=0.4");

    // Scroll Animations
    
    // Sections reveal
    const sections = document.querySelectorAll('.section-title');
    sections.forEach(section => {
        gsap.fromTo(section, 
            { y: 50, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 1, 
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%"
                }
            }
        );
    });

    // Service Cards reveal
    const serviceCards = document.querySelectorAll('.service-card');
    gsap.fromTo(serviceCards,
        { y: 50, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.services-grid',
                start: "top 85%"
            }
        }
    );

    // Project Cards reveal
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        gsap.fromTo(card,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%"
                }
            }
        );
    });

    // Timeline reveal
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        gsap.fromTo(item,
            { x: -50, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%"
                }
            }
        );
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if(contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch('/contact', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.status === 'success') {
                    formStatus.textContent = result.message;
                    formStatus.className = 'form-status success';
                    contactForm.reset();
                } else {
                    formStatus.textContent = result.message;
                    formStatus.className = 'form-status error';
                }
            } catch (error) {
                formStatus.textContent = "An error occurred. Please try again.";
                formStatus.className = 'form-status error';
            }
        });
    }
});
