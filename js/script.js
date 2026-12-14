document.addEventListener('DOMContentLoaded', () => {
    // Smooth Page Entrance
    requestAnimationFrame(() => {
        document.body.classList.add('page-loaded');
    });

    // Smooth Page Transitions on Navigation Links
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('http')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.body.classList.add('page-leaving');
                setTimeout(() => {
                    window.location.href = href;
                }, 380);
            });
        }
    });

    // Staggered Scroll & Entrance Reveal
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, idx * 90);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObserver.observe(el));

    // Lightweight Ambient Particle Canvas (Hearts, Petals & Sparkles)
    initAmbientParticles();

    // Page 1: Interactive Birthday Cake Candles
    const cake = document.getElementById('birthday-cake');
    if (cake) {
        let blown = false;
        cake.addEventListener('click', () => {
            const flames = cake.querySelectorAll('.flame');
            const hint = document.getElementById('cake-hint');
            blown = !blown;
            flames.forEach(f => f.classList.toggle('blown-out', blown));
            if (hint) {
                hint.textContent = blown
                    ? 'تمنّي أمنية حلوة يا هاجر ✨ (اضغطي مرة ثانية لإشعال الشموع)'
                    : 'اضغطي على الكيكة حتى تطفين الشموع 🕯️';
            }
            if (blown) {
                launchConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.55, 45);
            }
        });
    }

    // Page 2: Interactive Envelope Opening
    const envelope = document.getElementById('love-envelope');
    const letterPaper = document.getElementById('letter-paper');
    const openLetterBtn = document.getElementById('open-letter-btn');
    if (envelope && letterPaper) {
        const openEnvelope = () => {
            if (!envelope.classList.contains('opened')) {
                envelope.classList.add('opened');
                if (openLetterBtn) openLetterBtn.style.display = 'none';
                setTimeout(() => {
                    letterPaper.style.display = 'block';
                    requestAnimationFrame(() => {
                        letterPaper.classList.add('show');
                    });
                    launchConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.38, 40);
                }, 550);
            }
        };
        envelope.addEventListener('click', openEnvelope);
        if (openLetterBtn) openLetterBtn.addEventListener('click', openEnvelope);
    }

    // Page 3: Interactive Wish Cards Sparkle Feedback
    document.querySelectorAll('.wish-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const rect = card.getBoundingClientRect();
            launchConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
        });
    });

    // Page 4: 3D Gift Box Opening & Celebration
    const giftBox = document.getElementById('gift-box-3d');
    const openGiftBtn = document.getElementById('open-gift-btn');
    const surpriseCard = document.getElementById('surprise-reveal-card');

    if (giftBox && openGiftBtn && surpriseCard) {
        const triggerGiftOpen = () => {
            if (giftBox.classList.contains('opened')) return;
            giftBox.classList.add('opened');
            openGiftBtn.textContent = 'كل عام وإنتِ بخير يا أحلى هاجر 🎉';
            openGiftBtn.style.pointerEvents = 'none';

            // Multi-wave Confetti Explosion
            launchConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 95);
            setTimeout(() => {
                launchConfettiBurst(window.innerWidth * 0.25, window.innerHeight * 0.45, 50);
                launchConfettiBurst(window.innerWidth * 0.75, window.innerHeight * 0.45, 50);
            }, 350);

            setTimeout(() => {
                surpriseCard.style.display = 'block';
                requestAnimationFrame(() => {
                    surpriseCard.classList.add('active');
                });
            }, 650);
        };

        giftBox.addEventListener('click', triggerGiftOpen);
        openGiftBtn.addEventListener('click', triggerGiftOpen);
    }
});

/* ================= AMBIENT CANVAS ENGINE ================= */
let confettiParticles = [];

function initAmbientParticles() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // Adaptive particle count for smooth mobile performance
    const isMobile = width < 640;
    const ambientCount = isMobile ? 28 : 52;
    const symbols = ['❤', '✦', '🌸', '✨'];
    const colors = ['#ff85b3', '#ffd700', '#ffc2d9', '#d980fa', '#ffffff'];

    const particles = Array.from({ length: ambientCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 11 + 6,
        speedY: Math.random() * 0.65 + 0.25,
        speedX: (Math.random() - 0.5) * 0.45,
        alpha: Math.random() * 0.55 + 0.2,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        isPetal: Math.random() > 0.55,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.03
    }));

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw ambient floating hearts, sparkles & falling petals
        for (let p of particles) {
            p.angle += p.spin;
            if (p.isPetal) {
                p.y += p.speedY * 1.15;
                p.x += Math.sin(p.angle) * 0.65;
                if (p.y > height + 20) {
                    p.y = -20;
                    p.x = Math.random() * width;
                }
            } else {
                p.y -= p.speedY * 0.85;
                p.x += p.speedX;
                if (p.y < -20) {
                    p.y = height + 20;
                    p.x = Math.random() * width;
                }
            }

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.font = `${p.size}px sans-serif`;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle * 0.4);
            ctx.fillText(p.symbol, 0, 0);
            ctx.restore();
        }

        // Draw Confetti Burst Particles
        for (let i = confettiParticles.length - 1; i >= 0; i--) {
            const c = confettiParticles[i];
            c.x += c.vx;
            c.y += c.vy;
            c.vy += 0.14; // gravity
            c.vx *= 0.985;
            c.alpha -= 0.012;
            c.rotation += c.rotSpeed;

            if (c.alpha <= 0) {
                confettiParticles.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = c.alpha;
            ctx.fillStyle = c.color;
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation);
            if (c.shape === 'heart') {
                ctx.font = `${c.size + 4}px sans-serif`;
                ctx.fillText('❤', -c.size / 2, c.size / 2);
            } else if (c.shape === 'star') {
                ctx.font = `${c.size + 4}px sans-serif`;
                ctx.fillText('★', -c.size / 2, c.size / 2);
            } else {
                ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
            }
            ctx.restore();
        }

        requestAnimationFrame(animate);
    }

    animate();
}

function launchConfettiBurst(originX, originY, count = 60) {
    const palette = ['#ffd700', '#ff85b3', '#ffc2d9', '#ffffff', '#c56cf0', '#ffeaa7'];
    const shapes = ['rect', 'heart', 'star'];

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 7.5 + 2.5;
        confettiParticles.push({
            x: originX,
            y: originY,
            vx: Math.cos(angle) * velocity,
            vy: Math.sin(angle) * velocity - 3.2,
            size: Math.random() * 8 + 5,
            color: palette[Math.floor(Math.random() * palette.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            alpha: 1,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.2
        });
    }
}
