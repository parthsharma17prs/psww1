// ===================================
// CENTERED TIMELINE SCROLL ANIMATIONS
// ===================================

function updateCenteredTimelineAnimations() {
    const items = document.querySelectorAll('.timeline-item-centered');
    const windowHeight = window.innerHeight;
    const activeZoneTop = windowHeight * 0.3;
    const activeZoneBottom = windowHeight * 0.7;

    items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.top + (rect.height / 2);

        // Item is active when its center is in the middle zone of viewport
        const isActive = itemCenter > activeZoneTop && itemCenter < activeZoneBottom;

        if (isActive) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Progressive vertical line animation
function updateCenteredTimelineProgress() {
    const container = document.querySelector('.timeline-container');
    const progressLine = document.querySelector('.timeline-line-vertical-progress');

    if (!container || !progressLine) return;

    const containerRect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate scroll progress
    const scrollStart = containerRect.top;
    const containerHeight = container.offsetHeight;

    let scrollProgress = 0;

    if (scrollStart < windowHeight * 0.7 && containerRect.bottom > 0) {
        const visibleHeight = windowHeight * 0.7 - Math.max(scrollStart, -containerHeight);
        const totalScrollableHeight = containerHeight + windowHeight * 0.3;
        scrollProgress = Math.min(Math.max(visibleHeight / totalScrollableHeight, 0), 1);
    }

    // Update line height
    const percentage = scrollProgress * 100;
    progressLine.style.height = `${percentage}%`;
}

// Combined scroll handler for timeline
let timelineScrollFrame;

function handleCenteredTimelineScroll() {
    if (timelineScrollFrame) {
        cancelAnimationFrame(timelineScrollFrame);
    }

    timelineScrollFrame = requestAnimationFrame(() => {
        updateCenteredTimelineAnimations();
        updateCenteredTimelineProgress();
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    updateCenteredTimelineAnimations();
    updateCenteredTimelineProgress();
});

// Update on scroll
window.addEventListener('scroll', handleCenteredTimelineScroll);

// Update on resize
window.addEventListener('resize', () => {
    updateCenteredTimelineAnimations();
    updateCenteredTimelineProgress();
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');

        // Animate hamburger icon
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(7px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking on a link
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// ===================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// PARALLAX EFFECT (SUBTLE)
// ===================================

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;

            // Hero parallax
            const heroTitle = document.querySelector('.hero-title');
            if (heroTitle) {
                const speed = 0.3;
                heroTitle.style.transform = `translateY(${scrolled * speed}px)`;
                heroTitle.style.opacity = 1 - (scrolled / 600);
            }

            ticking = false;
        });

        ticking = true;
    }
});

// ===================================
// THEME TOGGLE (OPTIONAL)
// ===================================

const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        console.log('Theme toggle clicked');
    });
}

// ===================================
// CURSOR EFFECT (OPTIONAL PREMIUM TOUCH)
// ===================================

let cursor = null;
let cursorFollower = null;

if (window.innerWidth > 768) {
    cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background-color: white;
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        mix-blend-mode: difference;
        transition: transform 0.1s ease;
    `;

    cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    cursorFollower.style.cssText = `
        position: fixed;
        width: 32px;
        height: 32px;
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.15s ease;
    `;

    document.body.appendChild(cursor);
    document.body.appendChild(cursorFollower);

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX - 4 + 'px';
        cursor.style.top = mouseY - 4 + 'px';
    });

    function animateFollower() {
        const distX = mouseX - followerX;
        const distY = mouseY - followerY;

        followerX += distX * 0.1;
        followerY += distY * 0.1;

        cursorFollower.style.left = followerX - 16 + 'px';
        cursorFollower.style.top = followerY - 16 + 'px';

        requestAnimationFrame(animateFollower);
    }

    animateFollower();

    const hoverElements = document.querySelectorAll('a, button');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
        });
    });
}

// ===================================
// PRELOAD OPTIMIZATION
// ===================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'fadeIn 1s ease-out forwards';
    }
});

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

const style = document.createElement('style');
style.textContent = `
    body.keyboard-nav *:focus {
        outline: 2px solid white;
        outline-offset: 4px;
    }
`;
document.head.appendChild(style);

// ===================================
// CONSOLE BRANDING
// ===================================

console.log(
    '%c Positiveway Solutions ',
    'background: #ffffff; color: #000000; font-size: 18px; padding: 12px 24px; font-weight: bold;'
);
console.log(
    '%c Create Smart. Build Better. ',
    'background: #000000; color: #ffffff; font-size: 14px; padding: 8px 24px;'
);
console.log(
    '%c Built with precision and purpose ',
    'color: #999999; font-size: 12px; padding: 4px 24px;'
);
