/**
         * =========================================================================
         *  ANNIVERSARY_CONFIG — EDIT YOUR PHOTOS, NAMES & MESSAGES HERE
         * =========================================================================
         *  Place your real wedding photos in a `photos/` folder next to this HTML
         *  file (or use full image URLs from your backend/cloud storage).
         *  If a file isn't found yet, an elegant romantic SVG placeholder will
         *  appear automatically so all animations still work seamlessly.
         */

const ANNIVERSARY_CONFIG = {
    music: {
        src: 'music/track1.mp3', // Local path or URL (falls back to built-in melody if missing)
        title: 'DIL NU',
        artist: 'AP DHILLON',
        volume: 0.6
    },
    wifeName: "My Love",
    husbandName: "Forever Yours",
    weddingDate: "30 Days of Forever",

    // Love letter paragraphs
    loveLetter: [
        "It feels like just yesterday we were standing together, promising each other forever—and yet, these past 30 days have already given me a lifetime's worth of warmth.",
        "What I’ve loved most about our first month of marriage isn't just the big celebrations, but the quiet, ordinary moments in between. The sleepy mornings, the shared laughter over nothing, and the comfort of knowing that at the end of every day, I get to come home to you.",
        "I like the way you look at me when you think I’m not noticing, the way your hand finds mine in the dark, and the way our hearts seem to beat in sync even when we’re apart.",
        "Thank you for making this new chapter feel so effortless, so joyful, and so full of love. If the first month is already this good, I cannot wait to see what the rest of forever looks like with you by my side."
    ],

    // Tappable "Reasons I Love You" card deck
    reasons: [
        "Waking up next to you is still my absolute favourite part of every single day.",
        "It’s only been 30 days, yet you’ve already turned our house into the warmest home I’ve ever known.",
        "Your smile has this magical way of making even the hardest days feel lighter.",
        "You are just like i want to be, and I am so grateful to have you as my partner in this journey of life.",
        "How peaceful everything feels the moment I wrap my arms around you at the end of a long day.",
        "If I had to do it all over again, I’d still choose you in every single lifetime. Happy 1 month, my love."
    ],

    // Attach your photos here (local paths like 'photos/photo1.jpg' or full URLs)
    photos: [
        { src: "photos/photo1.jpg", caption: "A Beautiful Day", date: "Wedding Day" },
        { src: "photos/photo2.jpg", caption: "Jaimala Time", date: "Wedding Day" },
        { src: "photos/photo3.JPG", caption: "Clicking Photos with You", date: "Wedding Day" },
        { src: "photos/photo4.jpg", caption: "Looking each other in the eyes", date: "Wedding Day" },
        { src: "photos/photo5.jpg", caption: "Special Moments", date: "Wedding Day" },
        { src: "photos/photo6.JPG", caption: "Your Hand in Mine", date: "Wedding Day" },
        { src: "photos/photo7.JPG", caption: "Together at Every Turn", date: "Wedding Day" },
        { src: "photos/photo8.JPG", caption: "Our Memories", date: "Wedding Day" },
        { src: "photos/photo9.JPG", caption: "The Moment We Said 'I Do'", date: "Wedding Day" },
        { src: "photos/photo10.JPG", caption: "First Dinner Together", date: "Wedding Day" },
        { src: "photos/photo11.JPG", caption: "First Dinner Together", date: "Wedding Day" },
        { src: "photos/photo12.jpeg", caption: "Another Beautiful Moment", date: "Wedding Day" },
        { src: "photos/photo13.jpeg", caption: "After Marriage", date: "Reception Day" },
        { src: "photos/photo133.jpeg", caption: "First Function with You", date: "Our Month Together" },
        { src: "photos/photo14.jpeg", caption: "Trip Shopping", date: "Our Month Together" },
        { src: "photos/photo15.jpeg", caption: "A Beautiful Moment", date: "Our Month Together" },
        { src: "photos/photo16.jpeg", caption: "Together in Every Frame", date: "Our Month Together" },
        { src: "photos/photo17.jpeg", caption: "Our Happiest Days", date: "Our Month Together" },
        { src: "photos/photo18.jpeg", caption: "Smiles We Share", date: "Our Month Together" },
        { src: "photos/photo19.jpeg", caption: "Forever Feels This Good", date: "Our Month Together" },
        { src: "photos/photo20.jpeg", caption: "Our Little Adventure", date: "Our Month Together" },
        { src: "photos/photo21.jpeg", caption: "A Moment to Remember", date: "Our Month Together" },
        { src: "photos/photo22.jpeg", caption: "Just Us", date: "Our Month Together" },
        { src: "photos/photo23.jpeg", caption: "My Favourite Person", date: "Our Month Together" },
        { src: "photos/photo24.jpeg", caption: "Still Falling for You", date: "Our Month Together" },
        { src: "photos/photo25.jpeg", caption: "Love in Every Frame", date: "Our Month Together" },
        { src: "photos/photo26.jpeg", caption: "A Memory of Us", date: "Our Month Together" },
        { src: "photos/photo27.jpeg", caption: "One Beautiful Month", date: "Our Month Together" },
        { src: "photos/photo28.jpeg", caption: "With You, Always", date: "Our Month Together" },
        { src: "photos/photo29.jpeg", caption: "The Beginning of Forever", date: "Our Month Together" },
        { src: "photos/WhatsApp Image 2026-12-26 at 12.53.48 PM.jpeg", caption: "A Special Memory", date: "Our Month Together" },
        { src: "photos/WhatsApp Image 2026-12-26 at 12.53.49 PM (9).jpeg", caption: "Another Special Memory", date: "Our Month Together" },
    ]
};

/**
 * 1. GRACEFUL SVG FALLBACK GENERATOR
 * Automatically displayed if a photo path in ANNIVERSARY_CONFIG is not yet present.
 */
const FALLBACK_THEMES = [
    { bg1: '#FCEEE9', bg2: '#F2D0C7', icon: '<circle cx="42" cy="60" r="28"/><circle cx="78" cy="60" r="28"/><path d="M60 22l6-12h-12z" fill="#C9A25B" stroke="#C9A25B"/>' },
    { bg1: '#FFF4EB', bg2: '#F3D7C4', icon: '<path d="M60 105 C60 105 18 75 18 44 C18 28 31 18 45 18 C53 18 58 23 60 28 C62 23 67 18 75 18 C89 18 102 28 102 44 C102 75 60 105 60 105 Z" fill="rgba(212,106,126,0.25)"/>' },
    { bg1: '#FBF0EC', bg2: '#EBD2CC', icon: '<path d="M25 75h55v15a20 20 0 01-20 20H45a20 20 0 01-20-20V75z"/><path d="M80 80h12a10 10 0 010 20H80"/><path d="M40 55c0-10 8-10 8-20M58 55c0-10 8-10 8-20"/>' },
    { bg1: '#FDF3E7', bg2: '#F0D5C8', icon: '<path d="M60 20 L69 47 L98 47 L74 64 L83 92 L60 75 L37 92 L46 64 L22 47 L51 47 Z" fill="rgba(201,162,91,0.22)"/>' },
    { bg1: '#FCECE8', bg2: '#EBC8C0', icon: '<path d="M22 60c0-16 12-26 24-26 14 0 22 14 28 26 6 12 14 26 28 26 12 0 24-10 24-26s-12-26-24-26c-14 0-22 14-28 26-6 12-14 26-28 26-12 0-24-10-24-26z" transform="translate(-14, 0)"/>' }
];

function makeRomanticSvg(idx, caption, dateLabel) {
    const theme = FALLBACK_THEMES[idx % FALLBACK_THEMES.length];
    const safeCaption = String(caption || 'Our Memory').replace(/[&<>"]/g, '');
    const safeDate = String(dateLabel || '').replace(/[&<>"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
                <defs>
                    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="${theme.bg1}"/>
                        <stop offset="100%" stop-color="${theme.bg2}"/>
                    </linearGradient>
                </defs>
                <rect width="800" height="600" fill="url(#g)"/>
                <circle cx="400" cy="260" r="148" fill="rgba(255,255,255,0.24)"/>
                <circle cx="400" cy="260" r="114" fill="none" stroke="#C9A25B" stroke-width="2" stroke-dasharray="6 6" opacity="0.72"/>
                <g transform="translate(340, 200)" fill="none" stroke="#7A1C33" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${theme.icon}</g>
                <text x="400" y="458" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="26" fill="#7A1C33" opacity="0.88">${safeCaption}</text>
                <text x="400" y="496" text-anchor="middle" font-family="sans-serif" letter-spacing="4" font-size="14" fill="#C9A25B" font-weight="bold">${safeDate.toUpperCase()}</text>
            </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function applyImageFallback(imgEl, idx, caption, dateLabel) {
    imgEl.onerror = null;
    imgEl.src = makeRomanticSvg(idx, caption, dateLabel);
}

/**
 * 2. DREAMY BACKGROUND CANVAS (Petals & Golden Dust)
 */
class BackgroundCanvas {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.initParticles();
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }

    initParticles() {
        this.particles = [];
        const count = Math.min(46, Math.floor((this.width * this.height) / 19000));
        for (let i = 0; i < count; i++) this.particles.push(this.createParticle(true));
    }

    createParticle(randomY = false) {
        const type = Math.random() < 0.42 ? 'petal' : 'dust';
        return {
            type,
            x: Math.random() * this.width,
            y: randomY ? Math.random() * this.height : (type === 'petal' ? -20 : this.height + 20),
            size: type === 'petal' ? (6 + Math.random() * 7) : (1.5 + Math.random() * 2.4),
            speedY: type === 'petal' ? (0.35 + Math.random() * 0.5) : -(0.2 + Math.random() * 0.4),
            speedX: (Math.random() - 0.5) * 0.35,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.015,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: 0.01 + Math.random() * 0.015,
            opacity: type === 'dust' ? (0.25 + Math.random() * 0.45) : (0.18 + Math.random() * 0.28)
        };
    }

    update() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            p.sway += p.swaySpeed;
            p.x += p.speedX + Math.sin(p.sway) * 0.35;
            p.y += p.speedY;
            p.angle += p.spin;

            this.ctx.save();
            if (p.type === 'petal') {
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.angle);
                this.ctx.fillStyle = `rgba(212, 106, 126, ${p.opacity})`;
                this.ctx.beginPath();
                this.ctx.moveTo(0, -p.size);
                this.ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.8, p.size * 0.6, 0, p.size);
                this.ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.6, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
                this.ctx.fill();
            } else {
                this.ctx.fillStyle = `rgba(201, 162, 91, ${p.opacity})`;
                this.ctx.shadowBlur = 6;
                this.ctx.shadowColor = 'rgba(201, 162, 91, 0.55)';
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
            }
            this.ctx.restore();

            if (p.type === 'petal' && p.y > this.height + 25) this.particles[i] = this.createParticle(false);
            else if (p.type === 'dust' && p.y < -25) this.particles[i] = this.createParticle(false);
        }
    }
}

/**
 * 3. FOREGROUND CELEBRATION FX CANVAS
 */
class CelebrationFX {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.bursts = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }

    launchConfetti(x, y, count = 70) {
        const colors = ['#C9A25B', '#D46A7E', '#7A1C33', '#E6CE9A', '#F4C2C2'];
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const vel = 3 + Math.random() * 8;
            this.bursts.push({
                kind: Math.random() < 0.45 ? 'heart' : 'confetti',
                x, y,
                vx: Math.cos(angle) * vel,
                vy: Math.sin(angle) * vel - 3.5,
                gravity: 0.14,
                drag: 0.985,
                size: 5 + Math.random() * 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.15,
                life: 1,
                decay: 0.009 + Math.random() * 0.008
            });
        }
    }

    launchHeartFountain(x, y, count = 44) {
        const colors = ['#D46A7E', '#C9A25B', '#7A1C33', '#E6CE9A', '#B83B5E'];
        for (let i = 0; i < count; i++) {
            const spread = (Math.random() - 0.5) * 1.15;
            const speed = 5 + Math.random() * 7;
            this.bursts.push({
                kind: Math.random() < 0.78 ? 'heart' : 'sparkle',
                x: x + (Math.random() - 0.5) * 40,
                y,
                vx: Math.sin(spread) * speed,
                vy: -Math.cos(spread) * speed - 2.5,
                gravity: 0.11,
                drag: 0.99,
                size: 6 + Math.random() * 8,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: (Math.random() - 0.5) * 0.5,
                rotSpeed: (Math.random() - 0.5) * 0.04,
                life: 1,
                decay: 0.009 + Math.random() * 0.008
            });
        }
    }

    update() {
        if (this.bursts.length === 0) {
            this.ctx.clearRect(0, 0, this.width, this.height);
            return;
        }
        this.ctx.clearRect(0, 0, this.width, this.height);
        for (let i = this.bursts.length - 1; i >= 0; i--) {
            const b = this.bursts[i];
            b.vx *= b.drag;
            b.vy *= b.drag;
            b.vy += b.gravity;
            b.x += b.vx;
            b.y += b.vy;
            b.rotation += b.rotSpeed;
            b.life -= b.decay;
            if (b.life <= 0) {
                this.bursts.splice(i, 1);
                continue;
            }
            this.ctx.save();
            this.ctx.globalAlpha = Math.max(0, b.life);
            this.ctx.translate(b.x, b.y);
            this.ctx.rotate(b.rotation);
            this.ctx.fillStyle = b.color;
            if (b.kind === 'heart') {
                const s = b.size;
                this.ctx.beginPath();
                this.ctx.moveTo(0, s * 0.3);
                this.ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s * 1.1, 0, -s * 0.4);
                this.ctx.bezierCurveTo(s * 0.5, -s * 1.1, s, -s * 0.4, 0, s * 0.3);
                this.ctx.fill();
            } else if (b.kind === 'sparkle') {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, b.size * 0.35, 0, Math.PI * 2);
                this.ctx.fill();
            } else {
                this.ctx.fillRect(-b.size / 2, -b.size / 3, b.size, b.size * 0.6);
            }
            this.ctx.restore();
        }
    }
}

/**
 * 4. PHOTO SHOWCASE CONTROLLER (3 Switchable Animation Modes)
 */
let currentMode = 'cinematic';
let cinematicIndex = 0;
let cinematicPlaying = true;
let cinematicTimer = null;
const SLIDE_DURATION = 5500;

let carouselIndex = 0;
let carouselAutoTimer = null;

function renderAllPhotoModes() {
    const photos = ANNIVERSARY_CONFIG.photos;
    renderCinematicReel(photos);
    renderPolaroidCarousel(photos);
    renderFloatingGallery(photos);
}

// --- MODE A: CINEMATIC REEL ---
function renderCinematicReel(photos) {
    const container = document.getElementById('cinematic-slides-container');
    container.innerHTML = '';
    cinematicIndex = Math.min(cinematicIndex, photos.length - 1);

    photos.forEach((photo, idx) => {
        const slide = document.createElement('div');
        slide.className = `cinematic-slide kb-${idx % 4}` + (idx === cinematicIndex ? ' active' : '');
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.caption || 'Anniversary photo';
        img.onerror = () => applyImageFallback(img, idx, photo.caption, photo.date);
        slide.appendChild(img);
        container.appendChild(slide);
    });

    updateCinematicOverlay(photos);
    restartCinematicTimer();
}

function updateCinematicOverlay(photos) {
    const photo = photos[cinematicIndex] || photos[0];
    document.getElementById('cinematic-date').textContent = photo.date || `Memory ${cinematicIndex + 1}`;
    document.getElementById('cinematic-counter').textContent = `${cinematicIndex + 1} of ${photos.length}`;
    document.getElementById('cinematic-caption').textContent = photo.caption || 'Our Memory';
}

function goToCinematicSlide(newIdx) {
    const photos = ANNIVERSARY_CONFIG.photos;
    const slides = document.querySelectorAll('#cinematic-slides-container .cinematic-slide');
    if (!slides.length) return;

    slides[cinematicIndex]?.classList.remove('active');
    cinematicIndex = (newIdx + photos.length) % photos.length;
    const nextSlide = slides[cinematicIndex];
    if (nextSlide) {
        nextSlide.classList.remove('active');
        void nextSlide.offsetWidth;
        nextSlide.classList.add('active');
    }
    updateCinematicOverlay(photos);
    restartCinematicTimer();
}

function restartCinematicTimer() {
    clearTimeout(cinematicTimer);
    const progressEl = document.getElementById('cinematic-progress');
    progressEl.style.transition = 'none';
    progressEl.style.width = '0%';

    if (!cinematicPlaying || currentMode !== 'cinematic') return;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            progressEl.style.transition = `width ${SLIDE_DURATION}ms linear`;
            progressEl.style.width = '100%';
        });
    });

    cinematicTimer = setTimeout(() => {
        goToCinematicSlide(cinematicIndex + 1);
    }, SLIDE_DURATION);
}

// --- MODE B: 3D POLAROID CAROUSEL ---
function renderPolaroidCarousel(photos) {
    const stage = document.getElementById('carousel-stage');
    stage.innerHTML = '';
    carouselIndex = Math.min(carouselIndex, photos.length - 1);

    photos.forEach((photo, idx) => {
        const card = document.createElement('div');
        card.className = 'polaroid-3d';

        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.caption || 'Anniversary polaroid';
        img.onerror = () => applyImageFallback(img, idx, photo.caption, photo.date);

        const captionEl = document.createElement('p');
        captionEl.className = 'font-script text-xl text-burgundy text-center mt-3 truncate px-1';
        captionEl.textContent = photo.caption || '';

        const dateEl = document.createElement('p');
        dateEl.className = 'text-[10px] uppercase tracking-[0.2em] text-gold font-semibold text-center mt-0.5';
        dateEl.textContent = photo.date || '';

        card.appendChild(img);
        card.appendChild(captionEl);
        card.appendChild(dateEl);

        card.addEventListener('click', () => {
            if (idx === carouselIndex) {
                openLightbox(img.src, photo.caption, photo.date);
            } else {
                carouselIndex = idx;
                updateCarouselPositions();
                resetCarouselAutoRotate();
            }
        });
        stage.appendChild(card);
    });

    updateCarouselPositions();
    resetCarouselAutoRotate();
}

function updateCarouselPositions() {
    const cards = document.querySelectorAll('#carousel-stage .polaroid-3d');
    const total = cards.length;
    if (!total) return;

    cards.forEach((card, idx) => {
        let diff = idx - carouselIndex;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;

        const absDiff = Math.abs(diff);
        const translateX = diff * 175;
        const translateZ = -absDiff * 140;
        const rotateY = diff * -22;
        const rotateZ = diff * 3.5;
        const scale = Math.max(0.72, 1 - absDiff * 0.14);
        const opacity = absDiff > 2 ? 0 : Math.max(0.35, 1 - absDiff * 0.32);

        card.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
        card.style.opacity = opacity;
        card.style.zIndex = 20 - absDiff;
        card.style.pointerEvents = absDiff > 2 ? 'none' : 'auto';
    });
}

function resetCarouselAutoRotate() {
    clearInterval(carouselAutoTimer);
    if (currentMode !== 'carousel') return;
    carouselAutoTimer = setInterval(() => {
        const total = ANNIVERSARY_CONFIG.photos.length;
        carouselIndex = (carouselIndex + 1) % total;
        updateCarouselPositions();
    }, 3800);
}

// --- MODE C: FLOATING GALLERY ---
function renderFloatingGallery(photos) {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = '';

    photos.forEach((photo, idx) => {
        const item = document.createElement('div');
        item.className = 'floating-polaroid';
        const rotA = (idx % 2 === 0 ? -3.5 : 2.5) + 'deg';
        const rotB = (idx % 2 === 0 ? 2.5 : -3.5) + 'deg';
        const dur = (4.2 + (idx % 3) * 0.9) + 's';
        item.style.setProperty('--rot-a', rotA);
        item.style.setProperty('--rot-b', rotB);
        item.style.setProperty('--sway-dur', dur);

        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.caption || 'Anniversary memory';
        img.className = 'w-full aspect-square object-cover rounded-sm bg-blush/40';
        img.onerror = () => applyImageFallback(img, idx, photo.caption, photo.date);

        const captionEl = document.createElement('p');
        captionEl.className = 'font-script text-lg text-burgundy text-center mt-2.5 truncate';
        captionEl.textContent = photo.caption || '';

        const dateEl = document.createElement('p');
        dateEl.className = 'text-[10px] uppercase tracking-[0.18em] text-gold font-semibold text-center';
        dateEl.textContent = photo.date || '';

        item.appendChild(img);
        item.appendChild(captionEl);
        item.appendChild(dateEl);

        item.addEventListener('click', () => openLightbox(img.src, photo.caption, photo.date));
        grid.appendChild(item);
    });
}

// --- LIGHTBOX ---
function openLightbox(src, caption, dateLabel) {
    const modal = document.getElementById('lightbox-modal');
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-date').textContent = dateLabel || '';
    document.getElementById('lightbox-caption').textContent = caption || '';
    modal.classList.remove('hidden');
}

/**
 * 5. PERSONALIZATION BINDING & REASONS DECK
 */
function syncConfigToDOM() {
    document.querySelectorAll('.bind-wife-name').forEach(el => el.textContent = ANNIVERSARY_CONFIG.wifeName);
    document.querySelectorAll('.bind-your-name').forEach(el => el.textContent = ANNIVERSARY_CONFIG.husbandName);
    document.querySelectorAll('.bind-wedding-date').forEach(el => el.textContent = ANNIVERSARY_CONFIG.weddingDate);

    const letterContainer = document.getElementById('letter-body');
    letterContainer.innerHTML = '';
    ANNIVERSARY_CONFIG.loveLetter.forEach(paragraph => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        letterContainer.appendChild(p);
    });
}

let currentCardIndex = 0;

function renderCardDeck() {
    const reasons = ANNIVERSARY_CONFIG.reasons;
    const deck = document.getElementById('card-deck');
    const counter = document.getElementById('card-counter');
    deck.innerHTML = '';

    for (let offset = 2; offset >= 0; offset--) {
        const idx = (currentCardIndex + offset) % reasons.length;
        const text = reasons[idx];
        const card = document.createElement('div');
        card.className = 'reason-card';
        card.style.transform = `translateY(${offset * 12}px) scale(${1 - offset * 0.05})`;
        card.style.opacity = 1 - offset * 0.22;
        card.style.zIndex = 10 - offset;
        card.innerHTML = `
                    <div class="text-[11px] uppercase tracking-[0.22em] text-gold font-semibold">Reason #${idx + 1}</div>
                    <div class="my-auto px-2">
                        <p class="font-serif italic text-lg sm:text-xl text-burgundy leading-relaxed">${escapeHtml(text)}</p>
                    </div>
                    <div class="text-dusty-rose/70 text-sm">♥</div>
                `;
        if (offset === 0) {
            card.addEventListener('click', () => {
                card.classList.add('swiping-out');
                setTimeout(() => {
                    currentCardIndex = (currentCardIndex + 1) % reasons.length;
                    renderCardDeck();
                }, 300);
            });
        }
        deck.appendChild(card);
    }
    counter.textContent = `${currentCardIndex + 1} / ${reasons.length}`;
}

let countersAnimated = false;
function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    document.querySelectorAll('.counter').forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 1400;
        const startTime = performance.now();
        function step(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(step);
            else counter.textContent = target;
        }
        requestAnimationFrame(step);
    });
}

// Helpers
function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

let toastTimer;
function showToast(msg) {
    const toast = document.getElementById('love-toast');
    document.getElementById('love-toast-text').textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-4');
    }, 2800);
}

/**
 * 6. INITIALIZATION & EVENT LISTENERS
 */
let bgCanvas, fxCanvas;

function animateLoop() {
    bgCanvas.update();
    fxCanvas.update();
    requestAnimationFrame(animateLoop);
}

window.onload = function () {
    try {
        bgCanvas = new BackgroundCanvas('bg-canvas');
        fxCanvas = new CelebrationFX('fx-canvas');
        animateLoop();

        syncConfigToDOM();
        renderAllPhotoModes();
        renderCardDeck();

        // Envelope Reveal
        const envelope = document.getElementById('envelope');
        const envelopeScreen = document.getElementById('envelope-screen');
        const mainContent = document.getElementById('main-content');
        const tapPrompt = document.getElementById('tap-prompt');
        let isOpened = false;

        function openEnvelope() {
            if (isOpened) return;
            isOpened = true;
            envelope.classList.add('opened');
            tapPrompt.style.opacity = '0';
            startMusic();

            const rect = envelope.getBoundingClientRect();
            fxCanvas.launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 80);

            setTimeout(() => {
                envelopeScreen.style.opacity = '0';
                envelopeScreen.style.transform = 'scale(1.04)';
                setTimeout(() => {
                    envelopeScreen.style.display = 'none';
                    mainContent.classList.remove('hidden');
                    window.scrollTo({ top: 0, behavior: 'instant' });
                    restartCinematicTimer();

                    document.querySelectorAll('.reveal-item').forEach((item, idx) => {
                        setTimeout(() => item.classList.add('visible'), idx * 180);
                    });

                    const observer = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) animateCounters();
                        });
                    }, { threshold: 0.3 });
                    observer.observe(document.getElementById('milestones-section'));
                }, 800);
            }, 950);
        }

        envelope.addEventListener('click', openEnvelope);
        envelope.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
        });

        // Mode Switcher Pills
        document.querySelectorAll('.mode-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                currentMode = btn.getAttribute('data-mode');
                document.querySelectorAll('.mode-pill').forEach(b => {
                    b.classList.remove('bg-burgundy', 'text-ivory', 'shadow-sm');
                    b.classList.add('text-burgundy', 'hover:bg-blush/80');
                });
                btn.classList.add('bg-burgundy', 'text-ivory', 'shadow-sm');
                btn.classList.remove('text-burgundy', 'hover:bg-blush/80');

                document.querySelectorAll('.photo-mode-panel').forEach(p => p.classList.add('hidden'));
                document.getElementById(`mode-${currentMode}`).classList.remove('hidden');

                if (currentMode === 'cinematic') {
                    clearInterval(carouselAutoTimer);
                    restartCinematicTimer();
                } else if (currentMode === 'carousel') {
                    clearTimeout(cinematicTimer);
                    updateCarouselPositions();
                    resetCarouselAutoRotate();
                } else {
                    clearTimeout(cinematicTimer);
                    clearInterval(carouselAutoTimer);
                }
            });
        });

        // Cinematic Controls
        document.getElementById('cinematic-prev').addEventListener('click', () => goToCinematicSlide(cinematicIndex - 1));
        document.getElementById('cinematic-next').addEventListener('click', () => goToCinematicSlide(cinematicIndex + 1));
        document.getElementById('cinematic-play-pause').addEventListener('click', () => {
            cinematicPlaying = !cinematicPlaying;
            document.getElementById('cinematic-stage').classList.toggle('cinematic-paused', !cinematicPlaying);
            document.getElementById('icon-pause').classList.toggle('hidden', !cinematicPlaying);
            document.getElementById('icon-play').classList.toggle('hidden', cinematicPlaying);
            if (cinematicPlaying) restartCinematicTimer();
            else clearTimeout(cinematicTimer);
        });

        // Carousel Controls + Touch Swipe
        document.getElementById('carousel-prev').addEventListener('click', () => {
            const total = ANNIVERSARY_CONFIG.photos.length;
            carouselIndex = (carouselIndex - 1 + total) % total;
            updateCarouselPositions();
            resetCarouselAutoRotate();
        });
        document.getElementById('carousel-next').addEventListener('click', () => {
            const total = ANNIVERSARY_CONFIG.photos.length;
            carouselIndex = (carouselIndex + 1) % total;
            updateCarouselPositions();
            resetCarouselAutoRotate();
        });

        let touchStartX = 0;
        const carouselStage = document.getElementById('carousel-stage');
        carouselStage.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
        carouselStage.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 40) {
                const total = ANNIVERSARY_CONFIG.photos.length;
                carouselIndex = dx < 0 ? (carouselIndex + 1) % total : (carouselIndex - 1 + total) % total;
                updateCarouselPositions();
                resetCarouselAutoRotate();
            }
        });

        // Lightbox Close
        const lightboxModal = document.getElementById('lightbox-modal');
        document.getElementById('lightbox-close').addEventListener('click', () => lightboxModal.classList.add('hidden'));
        lightboxModal.addEventListener('click', e => { if (e.target === lightboxModal) lightboxModal.classList.add('hidden'); });

        // Finale "Shower with Love" Button
        const sendLoveBtn = document.getElementById('send-love-btn');
        const toastMessages = [
            "Best month of my life!",
            "Already missing you!",
            "Here's to forever, my love!",
            "Sending you a thousand kisses!",
            "So lucky you're my wife!"
        ];
        let toastIdx = 0;
        sendLoveBtn.addEventListener('click', () => {
            const rect = sendLoveBtn.getBoundingClientRect();
            fxCanvas.launchHeartFountain(rect.left + rect.width / 2, rect.top, 48);
            showToast(toastMessages[toastIdx]);
            toastIdx = (toastIdx + 1) % toastMessages.length;
        });

    } catch (err) {
        console.error('Initialization error:', err);
    }
};
const bgAudio = document.getElementById('bgAudio');
const musicPlayer = document.getElementById('musicPlayer');
const musicToggleBtn = document.getElementById('musicToggleBtn');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');

let isMusicPlaying = false;
let useFallbackSynth = false;
let audioCtx = null;
let synthInterval = null;
let noteInterval = null;

// Initialize track info & audio source
trackTitle.textContent = ANNIVERSARY_CONFIG.music.title;
trackArtist.textContent = ANNIVERSARY_CONFIG.music.artist;
bgAudio.src = ANNIVERSARY_CONFIG.music.src;
bgAudio.volume = 0;

bgAudio.addEventListener('error', () => {
    useFallbackSynth = true;
});

// Gentle Web Audio API romantic chord fallback if MP3 is missing
function startFallbackMelody() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const chords = [
        [261.63, 329.63, 392.00], // C
        [220.00, 261.63, 329.63], // Am
        [174.61, 220.00, 261.63], // F
        [196.00, 246.94, 293.66]  // G
    ];
    let idx = 0;

    const playChord = () => {
        const now = audioCtx.currentTime;
        chords[idx % chords.length].forEach((freq) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.04, now + 0.6);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 2.6);
            osc.connect(gain).connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 2.7);
        });
        idx++;
    };

    playChord();
    synthInterval = setInterval(playChord, 2800);
}

function stopFallbackMelody() {
    clearInterval(synthInterval);
    synthInterval = null;
}

// Spawn floating musical notes while playing
function startFloatingNotes() {
    const symbols = ['♪', '♫', '♬'];
    noteInterval = setInterval(() => {
        const note = document.createElement('span');
        note.className = 'floating-note';
        note.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        note.style.setProperty('--drift', `${(Math.random() * 70 - 50).toFixed(0)}px`);
        document.body.appendChild(note);
        setTimeout(() => note.remove(), 3300);
    }, 900);
}

function stopFloatingNotes() {
    clearInterval(noteInterval);
    noteInterval = null;
}

// Smooth volume fade-in
function fadeInAudio(targetVol) {
    let vol = 0;
    const step = setInterval(() => {
        vol = Math.min(targetVol, vol + 0.05);
        bgAudio.volume = vol;
        if (vol >= targetVol) clearInterval(step);
    }, 120);
}

async function startMusic() {
    if (isMusicPlaying) return;
    try {
        if (!useFallbackSynth && ANNIVERSARY_CONFIG.music.src) {
            await bgAudio.play();
            fadeInAudio(ANNIVERSARY_CONFIG.music.volume ?? 0.6);
        } else {
            startFallbackMelody();
        }
    } catch {
        useFallbackSynth = true;
        startFallbackMelody();
    }
    isMusicPlaying = true;
    musicPlayer.classList.add('playing');
    document.body.classList.add('music-playing');
    musicToggleBtn.textContent = '❚❚';
    startFloatingNotes();
}

function pauseMusic() {
    if (!isMusicPlaying) return;
    bgAudio.pause();
    stopFallbackMelody();
    stopFloatingNotes();
    isMusicPlaying = false;
    musicPlayer.classList.remove('playing');
    document.body.classList.remove('music-playing');
    musicToggleBtn.textContent = '▶';
}

musicToggleBtn.addEventListener('click', () => {
    isMusicPlaying ? pauseMusic() : startMusic();
});