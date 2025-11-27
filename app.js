// GSAP plugins are already loaded via CDN in the HTML file
// gsap is for animations
// ScrollTrigger is for scroll-based animations
const gsap = window.gsap // Declare gsap variable
const ScrollTrigger = window.ScrollTrigger // Declare ScrollTrigger variable

// Theme Management 
// This handles the theme toggle functionality
const themeToggle = document.getElementById('theme-toggle'); 
// We need access to body to change themes so whole website can change
const body = document.body; 

// Function to set theme based on user preference or system setting 
const currentTheme = localStorage.getItem('theme') 
|| (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
body.setAttribute('data-theme', currentTheme);

// Make Toggle Interactive

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme'); // Get current theme
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark' // Toggle theme
    body.setAttribute('data-theme', newTheme); // Change theme
    localStorage.setItem('theme', newTheme); // Save user preference

    // Animate the toggle button
    gsap.to(themeToggle, {
        scale: 0.9,
        duration: 0.4,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut"
    })
})

// Mobile Menu Management
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => { 
    menuToggle.classList.toggle('active'); // Toggle active class for animation
    mobileMenu.classList.toggle('active'); // Show/hide mobile menu

    // Prevent body scrolling when menu is open 
    if (mobileMenu.classList.contains('active')) { 
        body.style.overflow = 'hidden';
    } else { 
        body.style.overflow = '';
    }
})

const nav = document.querySelector('nav');

// Loading Animation 
function initLoader() { 
    const loader = document.querySelector('.loader')
    const loaderText = document.querySelector('.loader-text')
    const loaderProgress = document.querySelector('.loader-progress')

    // GSAP timeline for loader animation 
    // GSAP is a powerful animation library 
    gsap.to(loaderText, { // smoothly transition loader text
        opacity: 1, 
        duration: 0.7, 
        ease: "power2.out" // easing function for smoothness natural
    })

    // Animation progress bar
    gsap.to(loaderProgress, { 
        width: "100%", 
        duration: 2, 
        ease: "power2.inOut",//starts slowly speeds up then slows down 
        onComplete: () => {
            gsap.to(loader, { 
                opacity: 0, 
                duration: 0.7, 
                onComplete: () => { // After loader fades out
                    loader.style.display = 'none' // Hide loader after animation
                    initAnimations(); // Start main animations
                }
            })
        }
    })
}

// initialize loader on page load 
window.addEventListener('load', initLoader) 


// Custom cursor (only on desktop)
if (window.innerWidth > 768) {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX - 10,
            y: e.clientY - 10,
            duration: 0.1, 
        });

        gsap.to(cursorFollower, {
            x: e.clientX - 20,
            y: e.clientY - 20,
            duration: 0.15,
        });
    });
}




// initialize main animations after loader
function initAnimations() { 
    // Example animation: Fade in sections on scroll
    // Nav animation 
    gsap.to('nav', { 
        y: 0, 
        duration: 1, 
        ease: "power3.out",
    })

    // Hero Animation one element at a time 
    const heroTl = gsap.timeline(); 
    heroTl 
         .to('.hero-title', { 
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 1.2,
            ease: "power3.out",
         })
            .to('.hero-subtitle', { 
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            }, "-=0.6") // Overlap with previous animation
            .to('.hero-description', { 
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            }, "-=0.3") // Overlap with previous animation
            .to('.cta-button', { 
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            }, "-=0.3") // Overlap with previous animation
}