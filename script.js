// Set the target date - May 26, 2026
const targetDate = new Date('2026-05-26T23:59:59').getTime();

// Celebration messages
const celebrationMessages = [
    '🎉 Go Bull dogs 🎉',
    '⏰ Jobless!!!! ⏰',
    '🚀 Sab sahi ho jayega bhaalu 🚀',
    '✨ Yayyyyyyy ✨',
    '🌟 Paisa Paisa Paisa 🌟',
];

let messageIndex = 0;

// Photo gallery - Load photos from photos folder
const photoGallery = [
    'photos/IMG_5612.jpg',
    'photos/IMG_5613.jpg',
    'photos/IMG_5614.jpg',
    'photos/IMG_5615.jpg',
    'photos/IMG_5616.jpg',
    'photos/IMG_5617.jpg',
];

// Initialize orbiting photos with random selection
function initializeOrbitPhotos() {
    const photoOrbit = document.getElementById('photo-orbit');
    // Create 8 orbiting photos with random images from the gallery
    for (let i = 0; i < 8; i++) {
        const randomPhoto = photoGallery[Math.floor(Math.random() * photoGallery.length)];
        const img = document.createElement('img');
        img.src = randomPhoto;
        img.alt = 'Bhaalu';
        img.className = `orbit-photo photo-${(i % 6) + 1}`;
        img.style.animationDelay = `${i * 0.5}s`;
        photoOrbit.appendChild(img);
    }
}

// Update the countdown
function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        // Countdown finished
        document.getElementById('days').innerHTML = '00';
        document.getElementById('hours').innerHTML = '00';
        document.getElementById('minutes').innerHTML = '00';
        document.getElementById('seconds').innerHTML = '00';
        document.getElementById('status-message').innerHTML = '<p>🎊 Welcome to Freedom! 🎊 Bhaalu\'s notice period has ended!</p>';
        createConfetti();
        return;
    }

    // Calculate time remaining
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result
    document.getElementById('days').innerHTML = padZero(days);
    document.getElementById('hours').innerHTML = padZero(hours);
    document.getElementById('minutes').innerHTML = padZero(minutes);
    document.getElementById('seconds').innerHTML = padZero(seconds);

    // Update celebration message periodically
    if (seconds % 5 === 0 && minutes % 2 === 0) {
        messageIndex = (messageIndex + 1) % celebrationMessages.length;
    }
    document.getElementById('status-message').innerHTML = `<p>${celebrationMessages[messageIndex]}</p>`;
}

// Pad numbers with zero
function padZero(num) {
    return num < 10 ? '0' + num : num;
}

// Update the clock
function updateClock() {
    const now = new Date();

    // Get time for digital display
    const hours = padZero(now.getHours());
    const minutes = padZero(now.getMinutes());
    const seconds = padZero(now.getSeconds());
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';

    document.getElementById('current-time').innerHTML = `${hours}:${minutes}:${seconds} ${ampm}`;

    // Calculate angles for analog clock
    const secondDegrees = (seconds / 60) * 360;
    const minuteDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;
    const hourDegrees = (now.getHours() % 12 / 12) * 360 + (minutes / 60) * 30;

    // Apply rotation
    document.querySelector('.second-hand').style.transform = `rotate(${secondDegrees}deg)`;
    document.querySelector('.minute-hand').style.transform = `rotate(${minuteDegrees}deg)`;
    document.querySelector('.hour-hand').style.transform = `rotate(${hourDegrees}deg)`;
}

// Create confetti effect
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.delay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);

        // Remove element after animation
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Get random color for confetti
function getRandomColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#6bcf7f', '#ff8c42', '#a78bfa', '#fb7185'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Initialize updates
document.addEventListener('DOMContentLoaded', function() {
    updateCountdown();
    updateClock();
    initializeOrbitPhotos(); // Initialize orbiting photos

    // Update countdown every second
    setInterval(updateCountdown, 1000);

    // Update clock every 100ms for smooth animation
    setInterval(updateClock, 100);

    // Initial celebration
    const celebrationDiv = document.getElementById('celebration');
    const emojis = ['🎉', '🚀', '✨', '🌟', '🎊', '⏳'];
    celebrationDiv.innerHTML = emojis.map(e => `<span style="animation: bounce 2s infinite; display: inline-block; margin: 0 5px;">${e}</span>`).join('');
});

// Add some interactivity - show a message and spawn floating photos on click
document.addEventListener('click', function(e) {
    const messages = [
        'Bhaalu is counting down! 🎯',
        'New adventures await! 🌍',
        'Freedom is near! 🦅',
        'Two months to go! ⏰',
        'Here comes the future! 🚀',
    ];

    // Show text popup
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    const popup = document.createElement('div');
    popup.innerHTML = randomMessage;
    popup.style.position = 'fixed';
    popup.style.left = Math.random() * 80 + 10 + '%';
    popup.style.top = Math.random() * 80 + 10 + '%';
    popup.style.fontSize = '1.5rem';
    popup.style.fontWeight = 'bold';
    popup.style.color = '#fff';
    popup.style.textShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
    popup.style.pointerEvents = 'none';
    popup.style.animation = 'floatUp 2s ease-out forwards';
    popup.style.zIndex = '100';

    document.body.appendChild(popup);

    // Spawn floating photo at click location
    const randomPhoto = photoGallery[Math.floor(Math.random() * photoGallery.length)];
    const floatingPhoto = document.createElement('img');
    floatingPhoto.src = randomPhoto;
    floatingPhoto.alt = 'Bhaalu';
    floatingPhoto.className = 'floating-photo';
    floatingPhoto.style.left = e.clientX - 75 + 'px';
    floatingPhoto.style.top = e.clientY - 75 + 'px';
    
    document.body.appendChild(floatingPhoto);
    
    setTimeout(() => floatingPhoto.remove(), 4000);

    // Add the floatUp animation if not already defined
    if (!document.querySelector('style[data-float-up]')) {
        const style = document.createElement('style');
        style.setAttribute('data-float-up', 'true');
        style.innerHTML = `
            @keyframes floatUp {
                0% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-100px) scale(1.5);
                }
            }
        `;
        document.head.appendChild(style);
    }

    setTimeout(() => popup.remove(), 2100);
});
