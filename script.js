// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // =========================================
    // LOADER
    // =========================================
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            initAnimations();
        }, 1000);
    }, 2000); // 2 second loading screen

    // =========================================
    // CUSTOM CURSOR (Heart Trail)
    // =========================================
    document.addEventListener('mousemove', (e) => {
        const cursorTrail = document.getElementById('cursor-trail');
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.className = 'heart-trail';
        heart.style.left = `${e.clientX}px`;
        heart.style.top = `${e.clientY}px`;
        
        document.body.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            heart.remove();
        }, 1000);
    });

    // =========================================
    // AUDIO PLAYER
    // =========================================
    const musicBtn = document.getElementById('music-btn');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.innerHTML = '🎵 Play Music';
            musicBtn.style.boxShadow = '0 0 10px rgba(0, 243, 255, 0.3)';
        } else {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicBtn.innerHTML = '⏸️ Pause Music';
            musicBtn.style.boxShadow = '0 0 20px #ff00de, 0 0 40px #ff00de';
        }
        isPlaying = !isPlaying;
    });



    // =========================================
    // INTERACTIVE GIFT BOX
    // =========================================
    const giftBox = document.getElementById('gift-box');
    const surpriseMessage = document.getElementById('surprise-message');
    let isOpen = false;

    giftBox.addEventListener('click', () => {
        if (isOpen) return;
        
        // Shake animation
        giftBox.classList.add('shake');
        
        setTimeout(() => {
            giftBox.classList.remove('shake');
            giftBox.innerHTML = '🎉'; // Change icon to open box or party popper
            giftBox.style.transform = 'scale(1.2)';
            
            // Fire mini confetti
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });

            // Show message
            surpriseMessage.classList.remove('hidden');
            surpriseMessage.classList.add('reveal');
            isOpen = true;
        }, 500);
    });

    // =========================================
    // FINAL CELEBRATION BUTTON
    // =========================================
    const celebrateBtn = document.getElementById('celebrate-btn');
    celebrateBtn.addEventListener('click', () => {
        var duration = 3000;
        var end = Date.now() + duration;

        (function frame() {
            // launch a few confetti from the left edge
            confetti({
                particleCount: 7,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff00de', '#00f3ff', '#ffd700']
            });
            // and launch a few from the right edge
            confetti({
                particleCount: 7,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff00de', '#00f3ff', '#ffd700']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    });

    // =========================================
    // SIMPLE PARTICLES EFFECT FOR HERO
    // =========================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            // Neon colors
            const colors = ['#00f3ff', '#ff00de', '#9d00ff'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function initParticles() {
        for (let i = 0; i < 100; i++) {
            particlesArray.push(new Particle());
        }
    }
    initParticles();
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    // =========================================
    // GSAP ANIMATIONS
    // =========================================
    gsap.registerPlugin(ScrollTrigger);

    function initAnimations() {
        // Hero Section
        gsap.from(".gs-reveal", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Section Titles
        gsap.utils.toArray('.gs-fade').forEach(title => {
            gsap.from(title, {
                scrollTrigger: {
                    trigger: title,
                    start: "top 80%",
                },
                opacity: 0,
                y: 30,
                duration: 1
            });
        });

        // Memory Cards
        gsap.utils.toArray('.gs-slide-up').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                delay: i * 0.1
            });
        });

        // Gift Box
        gsap.from(".gs-scale", {
            scrollTrigger: {
                trigger: ".gs-scale",
                start: "top 80%",
            },
            scale: 0.5,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.7)"
        });

        // Gallery Items
        gsap.utils.toArray('.gs-pop').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                },
                scale: 0.8,
                opacity: 0,
                duration: 0.6,
                delay: i * 0.1,
                ease: "power2.out"
            });
        });

        // Finale
        gsap.from(".gs-finale", {
            scrollTrigger: {
                trigger: "#finale",
                start: "top 70%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.3,
            ease: "power3.out"
        });
    }
});
