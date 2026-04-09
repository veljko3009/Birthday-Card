// Global Variables
let confettiActive = false;
let candlesBlown = 0;
const totalCandles = 3;
let isPlaying = false;
const birthdayMessages = [
    "Wishing you a day filled with love and cheer! 💕",
    "May all your dreams come true this year! ✨",
    "You deserve all the happiness in the world! 🌍",
    "Here's to another amazing year ahead! 🥂",
    "Celebrating you today and always! 🎉"
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createBalloons();
    initConfetti();
    startCountdown();

    // Check if user has visited before (optional enhancement)
    if (localStorage.getItem('birthdayVisited')) {
        // Optional: Skip intro if visited before
        // openGift();
    }
});

// Open Gift Function
function openGift() {
    const introSection = document.getElementById('intro-section');
    const mainContent = document.getElementById('main-content');

    // Animate intro away
    introSection.style.transform = 'translateY(-100%)';

    setTimeout(() => {
        introSection.style.display = 'none';
        mainContent.classList.remove('hidden');

        // Start animations
        explodeConfetti();
        typeWriter();

        // Mark as visited
        localStorage.setItem('birthdayVisited', 'true');

        // Auto-play music if user wants (optional, requires interaction first)
        // toggleMusic();
    }, 1000);
}

// Typewriter Effect
function typeWriter() {
    const element = document.getElementById('typed-message');
    const message = birthdayMessages[Math.floor(Math.random() * birthdayMessages.length)];
    let i = 0;

    element.innerHTML = '';
    element.style.borderRight = '2px solid #f472b6';
    element.style.display = 'inline-block';

    function type() {
        if (i < message.length) {
            element.innerHTML += message.charAt(i);
            i++;
            setTimeout(type, 50);
        } else {
            element.style.borderRight = 'none';
            element.classList.add('animate-pulse');
        }
    }

    type();
}

// Confetti System
function initConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Confetti particles
    let particles = [];
    const colors = ['#f472b6', '#a78bfa', '#fbbf24', '#60a5fa', '#f87171', '#34d399'];

    function createParticle(x, y) {
        return {
            x: x || Math.random() * canvas.width,
            y: y || -10,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        };
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            // Remove particles that fall off screen
            if (p.y > canvas.height) {
                particles.splice(index, 1);
            }
        });

        // Add new particles occasionally
        if (confettiActive && particles.length < 200) {
            for (let i = 0; i < 5; i++) {
                particles.push(createParticle());
            }
        }

        requestAnimationFrame(animate);
    }

    animate();

    // Make function available globally
    window.explodeConfetti = function (x, y) {
        confettiActive = true;
        const centerX = x || window.innerWidth / 2;
        const centerY = y || window.innerHeight / 2;

        // Burst from center
        for (let i = 0; i < 50; i++) {
            const p = createParticle(centerX, centerY);
            p.speedY = (Math.random() - 0.5) * 10;
            p.speedX = (Math.random() - 0.5) * 10;
            particles.push(p);
        }

        // Stop auto-generation after 3 seconds
        setTimeout(() => {
            confettiActive = false;
        }, 3000);
    };

    // Click anywhere for confetti
    document.addEventListener('click', (e) => {
        if (!e.target.closest('button') && !e.target.closest('.candle-wrapper')) {
            explodeConfetti(e.clientX, e.clientY);
        }
    });
}

// Create Floating Balloons
function createBalloons() {
    const container = document.getElementById('balloons-container');
    const colors = ['bg-pink-400', 'bg-purple-400', 'bg-blue-400', 'bg-yellow-400', 'bg-rose-400'];

    for (let i = 0; i < 8; i++) {
        const balloon = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 8 + Math.random() * 4;

        balloon.className = `balloon absolute w-12 h-16 ${color} rounded-full opacity-60`;
        balloon.style.left = `${left}%`;
        balloon.style.animationDelay = `${delay}s`;
        balloon.style.animationDuration = `${duration}s`;

        // Balloon string
        const string = document.createElement('div');
        string.className = 'absolute w-0.5 h-20 bg-gray-400/50 left-1/2 -bottom-16';
        balloon.appendChild(string);

        container.appendChild(balloon);
    }
}

// Blow Out Candle
function blowCandle(element) {
    const flame = element.querySelector('.flame');
    if (flame.style.display === 'none') return;

    // Smoke effect
    const smoke = document.createElement('div');
    smoke.className = 'absolute -top-4 left-1/2 w-2 h-8 bg-gray-400/30 rounded-full blur-sm transform -translate-x-1/2 animate-float';
    element.appendChild(smoke);

    setTimeout(() => smoke.remove(), 1000);

    flame.style.display = 'none';
    candlesBlown++;

    // Play sound effect (visual feedback)
    element.classList.add('scale-95');
    setTimeout(() => element.classList.remove('scale-95'), 200);

    if (candlesBlown === totalCandles) {
        setTimeout(() => {
            document.getElementById('wish-message').classList.remove('hidden');
            explodeConfetti();
        }, 500);
    }
}

// Flip Memory Card
function flipCard(element) {
    const inner = element.querySelector('.memory-card-inner');
    const isFlipped = inner.style.transform === 'rotateY(180deg)';

    if (isFlipped) {
        inner.style.transform = 'rotateY(0deg)';
    } else {
        inner.style.transform = 'rotateY(180deg)';
        // Add confetti when revealing
        const rect = element.getBoundingClientRect();
        explodeConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
}

// Music Toggle
function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const btn = document.getElementById('music-btn');

    if (isPlaying) {
        audio.pause();
        btn.innerHTML = '<i data-lucide="music" class="w-5 h-5 text-gray-400"></i>';
        isPlaying = false;
    } else {
        audio.volume = 0.3;
        audio.play().catch(e => console.log('Audio play failed:', e));
        btn.innerHTML = '<i data-lucide="volume-2" class="w-5 h-5 text-purple-600"></i>';
        isPlaying = true;
    }
    lucide.createIcons();
}

// Countdown Timer
function startCountdown() {
    // Set to end of current day
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    function update() {
        const current = new Date();
        const diff = tomorrow - current;

        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        document.getElementById('days').textContent = '00'; // Today is the day!
    }

    update();
    setInterval(update, 1000);
}

// Scroll to Section
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Surprise Modal
function showSurprise() {
    const modal = document.getElementById('surprise-modal');
    const content = document.getElementById('surprise-content');

    modal.classList.remove('hidden');
    explodeConfetti();

    setTimeout(() => {
        content.style.transform = 'scale(1)';
    }, 10);

    // Big confetti explosion
    setTimeout(() => explodeConfetti(), 300);
    setTimeout(() => explodeConfetti(), 600);
}

function closeSurprise() {
    const modal = document.getElementById('surprise-modal');
    const content = document.getElementById('surprise-content');

    content.style.transform = 'scale(0)';

    setTimeout(() => {
        modal.classList.add('hidden');
    }, 500);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        explodeConfetti();
    }
    if (e.code === 'Escape') {
        closeSurprise();
    }
});