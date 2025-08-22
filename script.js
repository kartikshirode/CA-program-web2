// GSAP Animations for IITB2 Landing Page
document.addEventListener('DOMContentLoaded', function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    // Loading Screen Animation
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Hide loading screen after animations are ready
        gsap.to(loadingScreen, {
            opacity: 0,
            duration: 0.5,
            delay: 2,
            onComplete: () => {
                loadingScreen.style.display = 'none';
                initMainAnimations();
                initGamingEffects();
            }
        });    function initMainAnimations() {
        // Navbar slide-in animation
        gsap.fromTo('.navbar', {
            y: -100,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        });

        // Hero title animation with stagger
        gsap.fromTo('.title-line', {
            y: 100,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out",
            delay: 0.3
        });

        // Hero badge animation
        gsap.fromTo('.hero-badge', {
            scale: 0,
            opacity: 0
        }, {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            delay: 0.1
        });

        // Hero description fade-in
        gsap.fromTo('.hero-description', {
            y: 30,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            delay: 0.8
        });

        // Hero actions animation
        gsap.fromTo('.hero-actions', {
            y: 30,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            delay: 1
        });

        // Hero stats counter animation
        gsap.fromTo('.hero-stats', {
            y: 30,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            delay: 1.2,
            onComplete: animateCounters
        });

        // Central element animation
        gsap.fromTo('.central-element', {
            scale: 0,
            opacity: 0,
            rotation: -180
        }, {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1.5,
            ease: "back.out(1.7)",
            delay: 0.5
        });

        // Floating cards animation - Fixed and enhanced
        gsap.fromTo('.floating-card', {
            y: 100,
            opacity: 0,
            scale: 0.5,
            rotation: -10
        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "back.out(1.7)",
            delay: 1.2
        });

        // Social sidebar animation
        gsap.fromTo('.social-sidebar', {
            x: 100,
            opacity: 0
        }, {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: 1.8
        });

        // Scroll indicator animation
        gsap.fromTo('.scroll-indicator', {
            y: 30,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            delay: 1.8
        });
    }

    // Counter animation function
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            gsap.to(counter, {
                textContent: target,
                duration: 2.5,
                ease: "power2.out",
                snap: { textContent: 1 },
                onUpdate: function() {
                    const current = Math.ceil(this.targets()[0].textContent);
                    if (current >= 1000000) {
                        counter.textContent = (current / 1000000).toFixed(1) + 'M+';
                    } else if (current >= 1000) {
                        counter.textContent = (current / 1000).toFixed(0) + 'K+';
                    } else {
                        counter.textContent = current.toLocaleString() + '+';
                    }
                }
            });
        });
    }

    // Gaming-specific effects
    function initGamingEffects() {
        // Enhanced floating particles with more dynamic movement
        gsap.to('.particle', {
            y: -100,
            x: 50,
            rotation: 360,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            stagger: 0.2
        });

        // Gaming logo pulse effect with more intensity
        gsap.to('.logo-icon', {
            scale: 1.15,
            rotation: 5,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });

        // Enhanced rotating rings with glow effect
        gsap.to('.ring-1', {
            rotation: 360,
            duration: 6,
            repeat: -1,
            ease: "none"
        });

        gsap.to('.ring-2', {
            rotation: -360,
            duration: 9,
            repeat: -1,
            ease: "none"
        });

        gsap.to('.ring-3', {
            rotation: 360,
            duration: 4,
            repeat: -1,
            ease: "none"
        });

        // Enhanced floating cards with better animations
        const gamingCards = document.querySelectorAll('.floating-card');
        gamingCards.forEach((card, index) => {
            // Individual floating animation for each card
            gsap.to(card, {
                y: -20,
                rotation: index % 2 === 0 ? 3 : -3,
                duration: 2 + index * 0.3,
                repeat: -1,
                yoyo: true,
                ease: "power2.inOut",
                delay: index * 0.2
            });

            // Enhanced hover effects
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    scale: 1.2,
                    rotation: 0,
                    y: -10,
                    boxShadow: "0 20px 40px rgba(255, 107, 53, 0.6), 0 0 50px rgba(255, 107, 53, 0.8)",
                    borderColor: "#ffd700",
                    duration: 0.3,
                    ease: "power2.out"
                });
                
                // Icon rotation and scale
                gsap.to(card.querySelector('i'), {
                    rotation: 360,
                    scale: 1.3,
                    color: "#ffd700",
                    duration: 0.6,
                    ease: "power2.out"
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    scale: 1,
                    boxShadow: "0 0 0px rgba(255, 107, 53, 0)",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                    duration: 0.3,
                    ease: "power2.out"
                });
                
                gsap.to(card.querySelector('i'), {
                    rotation: 0,
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });

        // Enhanced energy pulse with multiple rings
        gsap.to('.energy-pulse', {
            scale: 4,
            opacity: 0,
            duration: 1.2,
            repeat: -1,
            ease: "power2.out"
        });

        // Shooting stars animation
        gsap.to('.star', {
            x: '100vw',
            y: -200,
            duration: 3,
            repeat: -1,
            ease: "power2.out",
            stagger: 0.6
        });

        // Energy lines flow
        gsap.to('.energy-line', {
            x: '100%',
            duration: 4,
            repeat: -1,
            ease: "power2.inOut",
            stagger: 1
        });

        // Geometric shapes enhanced movement
        gsap.to('.shape', {
            rotation: 360,
            scale: 1.2,
            duration: 8,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            stagger: 1
        });

        // Gaming theme gradient animation for title - enhanced
        gsap.to('.highlight-text', {
            backgroundPosition: "400% center",
            duration: 2,
            repeat: -1,
            ease: "none"
        });

        // Additional flashy effects for stats
        gsap.to('.stat-number', {
            textShadow: "0 0 20px #ffd700",
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
            stagger: 0.5
        });
    }

    // Continuous button pulse animation - enhanced for gaming
    gsap.to('.pulse-btn', {
        scale: 1.1,
        boxShadow: "0 0 30px rgba(255, 107, 53, 0.8)",
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
    });

    // Floating animation for cards - enhanced and fixed
    // Note: Individual card animations are now handled in initGamingEffects()

    // Scroll-triggered animations
    
    // Games section fade-in
    gsap.fromTo('.about-section .section-header', {
        y: 50,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    // Game cards animation
    gsap.fromTo('.about-card', {
        y: 50,
        opacity: 0,
        scale: 0.8
    }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: '.about-cards',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    // Tournament section animations
    gsap.fromTo('.innovation-section .section-header', {
        y: 50,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.innovation-section',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    gsap.fromTo('.innovation-item', {
        y: 50,
        opacity: 0,
        scale: 0.8
    }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: '.innovation-grid',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    // Community section animations
    gsap.fromTo('.contact-section .section-header', {
        y: 50,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    gsap.fromTo('.contact-info', {
        x: -50,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    gsap.fromTo('.contact-form', {
        x: 50,
        opacity: 0
    }, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    // Hover animations for interactive elements
    
    // Nav links hover effect
    const navLinkElements = document.querySelectorAll('.nav-link');
    navLinkElements.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                y: -3,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Button hover effects
    const primaryBtns = document.querySelectorAll('.primary-btn');
    primaryBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                y: -5,
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                y: 0,
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Secondary button hover
    const secondaryBtns = document.querySelectorAll('.secondary-btn');
    secondaryBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                y: -3,
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(btn.querySelector('.play-icon'), {
                rotation: 360,
                duration: 0.6,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Card hover animations
    const aboutCards = document.querySelectorAll('.about-card');
    aboutCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                scale: 1.02,
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(card.querySelector('.card-icon'), {
                rotation: 360,
                duration: 0.6,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Innovation items hover
    const innovationItems = document.querySelectorAll('.innovation-item');
    innovationItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                y: -8,
                scale: 1.03,
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(item.querySelector('.innovation-icon'), {
                scale: 1.1,
                rotation: 10,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                y: 0,
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(item.querySelector('.innovation-icon'), {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Social links animation
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                scale: 1.1,
                rotation: 5,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Form input focus animations
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input, {
                scale: 1.02,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        input.addEventListener('blur', () => {
            gsap.to(input, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Scroll-based parallax effect for background elements
    gsap.to('.floating-particles .particle', {
        y: -100,
        duration: 1,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });

    gsap.to('.geometric-shapes .shape', {
        rotation: 360,
        duration: 1,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom top",
            scrub: 2
        }
    });

    // Smooth scroll for navigation links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: targetElement,
                        offsetY: 80
                    },
                    ease: "power2.inOut"
                });
            }
        });
    });

    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinksMenu = document.querySelector('.nav-links');
    
    if (mobileMenuToggle && navLinksMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinksMenu.classList.toggle('active');
            
            if (navLinksMenu.classList.contains('active')) {
                gsap.fromTo(navLinksMenu, {
                    height: 0,
                    opacity: 0
                }, {
                    height: 'auto',
                    opacity: 1,
                    duration: 0.5,
                    ease: "power2.out"
                });
            } else {
                gsap.to(navLinksMenu, {
                    height: 0,
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.in"
                });
            }
        });
    }

    // Intersection Observer for performance optimization
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.fade-in-element, .scale-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Text typing animation for hero title (alternative)
    const heroTitleAlternative = () => {
        const titleLines = document.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            const text = line.textContent;
            line.textContent = '';
            
            gsap.to(line, {
                duration: 1.5,
                text: text,
                delay: index * 0.3 + 0.5,
                ease: "none"
            });
        });
    };

    // Uncomment the line below to use typing animation instead of slide-in
    // heroTitleAlternative();

    // Performance optimization: Reduce motion for users who prefer it
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.globalTimeline.timeScale(0.5);
    }

    // Add resize listener for responsive animations
    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
    });

    console.log('🎮 GameVerse animations initialized successfully!');
});
