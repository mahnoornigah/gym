
// Initialize Icons
lucide.createIcons();

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Modal Logic
const modal = document.getElementById('trialModal');
const openBtns = document.querySelectorAll('.openTrialBtn');
const closeBtn = document.getElementById('closeModal');

openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable scroll
    });
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Enable scroll
});

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

window.onload = () => {
    // Hero Animation
    gsap.to(".hero-content", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.5
    });

    // Reveal animations on scroll
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Hover glow logic for class cards (dynamic)
    const cards = document.querySelectorAll('.class-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { borderColor: "#d4ff00", duration: 0.3 });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { borderColor: "transparent", duration: 0.3 });
        });
    });

    // Infinite review slider animation
    const track = document.querySelector('.review-track');
    const clone = track.innerHTML;
    track.innerHTML += clone; // Duplicate for seamless loop

    gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 25,
        ease: "none"
    });
};

// Header color change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = "rgba(5, 5, 5, 0.95)";
    } else {
        header.style.background = "rgba(10, 10, 10, 0.8)";
    }
});