// Shared JS for individual pages

// ========== SOUND EFFECTS ==========
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency = 800, duration = 100, type = 'sine') {
  try {
    const now = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.value = frequency;
    osc.type = type;
    
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration / 1000);
    
    osc.start(now);
    osc.stop(now + duration / 1000);
  } catch (e) {
    // Audio context may not be available
  }
}

function playClickSound() {
  playSound(600, 100);
}

function playSuccessSound() {
  playSound(800, 150);
  setTimeout(() => playSound(1000, 150), 150);
}

// ========== ENHANCED CONFETTI ==========
function createConfetti(amount = 30) {
  const colors = ['#ff4444','#ff6b6b','#ff8787','#ffb3b3','#ff69b4','#ff1493','#ff69b4'];
  
  for (let i = 0; i < amount; i++) {
    const el = document.createElement('div');
    el.className = 'confetti';
    el.style.left = Math.random() * window.innerWidth + 'px';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.top = '-10px';
    el.style.width = (Math.random() * 8 + 6) + 'px';
    el.style.height = el.style.width;
    el.style.borderRadius = '50%';
    el.style.animationDelay = (Math.random() * 0.8) + 's';
    document.body.appendChild(el);
    
    playSound(400 + Math.random() * 400, 50);
    
    setTimeout(() => el.remove(), 4000);
  }
}

// ========== PRELOADING ==========
function preloadImages(imageUrls) {
  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
}

function preloadVideo(videoUrl) {
  const video = document.createElement('video');
  video.src = videoUrl;
  video.preload = 'metadata';
}

// Preload media on page load
window.addEventListener('load', () => {
  const images = Array.from(document.querySelectorAll('img')).map(img => img.src);
  const video = document.querySelector('video');
  
  preloadImages(images);
  if (video) preloadVideo(video.src);
  
  // Mark images as loaded
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', () => {
      img.classList.add('loaded');
    });
  });
});

// ========== INTERACTION HANDLERS ==========
function handleNo(btn) {
  playClickSound();
  // move the button slightly away to be playful
  const randomX = Math.random() * 160 - 80;
  const randomY = Math.random() * 60 - 30;
  btn.style.transform = `translate(${randomX}px, ${randomY}px)`;
  btn.style.transition = 'transform 0.18s ease';
}

function showGift(el) {
  playSuccessSound();
  const label = el.querySelector('.gift-label');
  const original = label.textContent;
  label.textContent = '🎉 Enjoy!';
  createConfetti(20);
  setTimeout(() => label.textContent = original, 1400);
}

function selectAnswer(el) {
  playClickSound();
  document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
}

// ========== PAGE TRANSITIONS ==========
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (link && !link.hasAttribute('onclick')) {
    // Add fade out effect before navigation
    setTimeout(() => {
      document.body.classList.add('fade-out');
    }, 50);
  }
});

// Fade in on page load
window.addEventListener('load', () => {
  document.body.classList.remove('fade-out');
});

// Add click sound to all buttons
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', playClickSound);
  });
  
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      playSound(700, 80);
    });
  });
});

// Small helper: attach keyboard left/right for pages that include dot navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    const next = document.querySelector('[data-next]');
    if (next) location.href = next.getAttribute('data-next');
  }
  if (e.key === 'ArrowLeft') {
    const prev = document.querySelector('[data-prev]');
    if (prev) location.href = prev.getAttribute('data-prev');
  }
});

