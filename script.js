// Music functionality
let isPlaying = false;
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicToggle.innerHTML = '<span class="music-icon">🔇</span>';
    } else {
        music.play().catch(e => console.log('Audio play failed:', e));
        musicToggle.innerHTML = '<span class="music-icon">🎵</span>';
    }
    isPlaying = !isPlaying;
});

// Quote carousel functionality
let currentQuoteIndex = 0;
const quotes = document.querySelectorAll('.quote');
const dots = document.querySelectorAll('.dot');

function showQuote(index) {
    quotes.forEach((quote, i) => {
        quote.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function changeQuote(direction) {
    currentQuoteIndex += direction;
    if (currentQuoteIndex >= quotes.length) currentQuoteIndex = 0;
    if (currentQuoteIndex < 0) currentQuoteIndex = quotes.length - 1;
    showQuote(currentQuoteIndex);
}

function currentQuote(index) {
    currentQuoteIndex = index - 1;
    showQuote(currentQuoteIndex);
}

// Auto-advance quotes
setInterval(() => {
    changeQuote(1);
}, 8000);

// Memory Lane functionality
function revealMemory(memoryNumber) {
    const memoryCard = document.querySelector(`.memory-card:nth-child(${memoryNumber})`);
    
    // Add flip animation
    memoryCard.classList.add('flipped');
    
    // Add special effects based on memory type
    switch(memoryNumber) {
        case 1:
            createFloatingHearts(memoryCard);
            break;
        case 2:
            createMusicNotes(memoryCard);
            break;
        case 3:
            createSparkleEffect(memoryCard);
            break;
        case 4:
            createPhotoGlow(memoryCard);
            break;
        case 5:
            createStarTrail(memoryCard);
            break;
        case 6:
            createBirthdaySparkles(memoryCard);
            break;
    }
    
    // Auto-flip back after 8 seconds
    setTimeout(() => {
        memoryCard.classList.remove('flipped');
    }, 8000);
}

function createFloatingHearts(container) {
    const hearts = ['💕', '💖', '💗', '💝'];
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = '1.5rem';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.pointerEvents = 'none';
        heart.style.animation = `floatUp 3s ease-out forwards`;
        heart.style.animationDelay = i * 0.2 + 's';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 3000);
    }
}

function createMusicNotes(container) {
    const notes = ['♪', '♫', '♬', '♩'];
    for (let i = 0; i < 6; i++) {
        const note = document.createElement('div');
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        note.style.position = 'absolute';
        note.style.fontSize = '1.2rem';
        note.style.left = Math.random() * 100 + '%';
        note.style.top = Math.random() * 100 + '%';
        note.style.color = 'rgba(255, 255, 255, 0.8)';
        note.style.pointerEvents = 'none';
        note.style.animation = `noteFloat 2s ease-in-out infinite`;
        note.style.animationDelay = i * 0.3 + 's';
        container.appendChild(note);
        
        setTimeout(() => note.remove(), 6000);
    }
}

function createSparkleEffect(container) {
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.fontSize = '1rem';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.animation = `sparkleGlow 1.5s ease-in-out infinite`;
        sparkle.style.animationDelay = i * 0.15 + 's';
        container.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 4500);
    }
}

function createPhotoGlow(container) {
    const glow = document.createElement('div');
    glow.style.position = 'absolute';
    glow.style.top = '0';
    glow.style.left = '0';
    glow.style.width = '100%';
    glow.style.height = '100%';
    glow.style.background = 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)';
    glow.style.pointerEvents = 'none';
    glow.style.animation = 'glowPulse 2s ease-in-out infinite';
    glow.style.borderRadius = '20px';
    container.appendChild(glow);
    
    setTimeout(() => glow.remove(), 6000);
}

function createStarTrail(container) {
    const stars = ['⭐', '🌟', '✨'];
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('div');
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.position = 'absolute';
        star.style.fontSize = '1.5rem';
        star.style.left = '10%';
        star.style.top = '10%';
        star.style.pointerEvents = 'none';
        star.style.animation = `starTrail 3s ease-out forwards`;
        star.style.animationDelay = i * 0.4 + 's';
        container.appendChild(star);
        
        setTimeout(() => star.remove(), 3000);
    }
}

function createBirthdaySparkles(container) {
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '🎉';
        sparkle.style.position = 'absolute';
        sparkle.style.fontSize = '1.2rem';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.animation = `celebrationPop 1s ease-out forwards`;
        sparkle.style.animationDelay = i * 0.1 + 's';
        container.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 3000);
    }
}

// Surprise functionality
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseModal = document.getElementById('surpriseModal');
const yesModal = document.getElementById('yesModal');

surpriseBtn.addEventListener('click', () => {
    surpriseModal.style.display = 'flex';
    createConfetti();
    
    // Add sparkle effect to button
    surpriseBtn.style.animation = 'heartGlow 0.5s ease-in-out';
});

function closeSurprise() {
    surpriseModal.style.display = 'none';
}

function showYesResponse() {
    surpriseModal.style.display = 'none';
    yesModal.style.display = 'flex';
    createCelebrationHearts();
}

function showMaybeResponse() {
    alert("I'll keep trying to win your heart! 💕");
}

function closeYesModal() {
    yesModal.style.display = 'none';
}

// Confetti animation
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#ff9a9e', '#fecfef', '#ffd1dc', '#ffb6c1', '#dda0dd'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function createCelebrationHearts() {
    const heartsContainer = document.querySelector('.celebration-hearts');
    const hearts = ['💕', '💖', '💗', '💝', '💘'];
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.fontSize = '2rem';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.animation = `celebrationFloat ${Math.random() * 2 + 3}s ease-out forwards`;
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

// Add confetti fall animation
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(600px) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for any internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 1s ease-out forwards';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('.gallery-section, .video-section, .quotes-section, .surprise-section').forEach(section => {
    observer.observe(section);
});

console.log('Happy Birthday website loaded! 💖');