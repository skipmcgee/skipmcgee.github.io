const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme Toggle (the saved theme is applied by the inline script in the layout's <head>)
function saveTheme(theme) {
    try {
        localStorage.setItem('theme', theme);
    } catch (e) { /* storage blocked: the choice lasts for this page only */ }
}

function toggleTheme() {
    const root = document.documentElement;
    const themeToggle = document.querySelector('.theme-toggle');

    if (root.getAttribute('data-theme') === 'light') {
        root.removeAttribute('data-theme');
        themeToggle.textContent = '◉';
        saveTheme('dark');
    } else {
        root.setAttribute('data-theme', 'light');
        themeToggle.textContent = '○';
        saveTheme('light');
    }
}

// Mobile menu
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.textContent = open ? '✕' : '☰';
}

navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
    }
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

// Intersection Observer for animations
const observerOptions = {
    // Any overlap counts: a ratio can be unreachable for sections taller than the screen
    threshold: 0,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Smooth scrolling for same-page navigation links (bare "#id" or "/#id" hrefs).
// If the target isn't on this page (e.g. a "/#about" link clicked from /gallery/),
// let the browser navigate there normally instead of intercepting the click.
document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const hash = this.getAttribute('href').replace(/^\//, '');
        const target = document.querySelector(hash);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: reduceMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        }
    });
});

// Add hover effects to interactive elements
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.borderColor = '#00d4ff';
    });

    card.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.borderColor = '#00ff88';
    });
});

// Matrix rain effect (simplified)
function createMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        opacity: 0.05;
    `;

    for (let i = 0; i < 15; i++) {
        const drop = document.createElement('div');
        drop.textContent = Math.random() < 0.5 ? '1' : '0';
        drop.style.cssText = `
            position: absolute;
            color: var(--primary-cyber);
            font-family: 'JetBrains Mono', monospace;
            font-size: 12px;
            animation: matrixFall ${4 + Math.random() * 6}s linear infinite;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        matrixContainer.appendChild(drop);
    }

    document.body.appendChild(matrixContainer);
}

// Add matrix rain keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes matrixFall {
        0% { top: -20px; opacity: 0; }
        10% { opacity: 0.8; }
        90% { opacity: 0.8; }
        100% { top: 100vh; opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize matrix rain
if (!reduceMotion) createMatrixRain();

// Glitch effect for title
function glitchEffect() {
    const title = document.querySelector('.hero-title');
    if (title && Math.random() < 0.3) {
        const originalFilter = title.style.filter;
        title.style.filter = 'hue-rotate(180deg) saturate(2)';
        setTimeout(() => {
            title.style.filter = originalFilter || 'none';
        }, 150);
    }
}

// Random glitch effect
if (!reduceMotion) setInterval(glitchEffect, 2000 + Math.random() * 4000);

// Terminal typing effect
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
}

document.addEventListener('DOMContentLoaded', () => {
    // Match the toggle icon to the theme already applied
    if (document.documentElement.getAttribute('data-theme') === 'light') {
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) themeToggle.textContent = '○';
    }

    if (reduceMotion) return;

    // Initialize typing effect for subtitle
    setTimeout(() => {
        const subtitle = document.querySelector('.hero-subtitle');
        if (subtitle) {
            const originalText = subtitle.textContent;
            typeWriter(subtitle, originalText, 80);
        }
    }, 1000);
});

window.addEventListener('scroll', () => {
    // Scroll Progress
    const scrollProgress = document.querySelector('.scroll-progress');
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';

    // Navbar background on scroll
    document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 100);

    if (reduceMotion) return;

    // Parallax effect for floating elements
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');

    parallaxElements.forEach((element, index) => {
        const speed = 0.1 + (index * 0.05);
        element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
    });
});
