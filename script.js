function unleashSurprise() {
    const surpriseSection = document.getElementById('surpriseSection');
    const button = document.querySelector('.mega-surprise-btn');
    
    // Activate the surprise section
    surpriseSection.classList.add('active');
    
    // Disable button
    button.disabled = true;
    button.style.opacity = '0.5';
    button.style.cursor = 'not-allowed';
    
    // Create massive confetti explosion
    createMassiveConfetti();
    
    // Add floating emojis throughout
    setTimeout(() => {
        continuousEmojiRain();
    }, 500);
    
    // Create sparkle bursts
    setTimeout(() => {
        createSparkleBursts();
    }, 1000);
}

function createMassiveConfetti() {
    const colors = ['#FFD700', '#FF6B9D', '#4FC3F7', '#66BB6A', '#FF6B00', '#FFA726'];
    const shapes = ['▪', '▴', '●', '★', '◆'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.textContent = shape;
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.fontSize = Math.random() * 30 + 15 + 'px';
        confetti.style.color = color;
        confetti.style.zIndex = '10000';
        confetti.style.pointerEvents = 'none';
        confetti.style.opacity = '0.9';
        
        const duration = Math.random() * 3 + 2;
        const drift = (Math.random() - 0.5) * 200;
        
        confetti.style.animation = `confettiDrop ${duration}s ease-out forwards`;
        confetti.style.setProperty('--drift', drift + 'px');
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

function continuousEmojiRain() {
    const emojis = ['🎉', '🎊', '🎈', '🎁', '⭐', '✨', '🌟', '💛', '🎂', '🍰', '🧁', '🥳'];
    
    const interval = setInterval(() => {
        const emoji = document.createElement('div');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.position = 'fixed';
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.top = '-50px';
        emoji.style.fontSize = Math.random() * 40 + 20 + 'px';
        emoji.style.zIndex = '9999';
        emoji.style.pointerEvents = 'none';
        emoji.style.animation = `emojiFloat ${Math.random() * 4 + 3}s linear forwards`;
        
        document.body.appendChild(emoji);
        
        setTimeout(() => {
            emoji.remove();
        }, 7000);
    }, 300);
    
    // Stop after 10 seconds
    setTimeout(() => {
        clearInterval(interval);
    }, 10000);
}

function createSparkleBursts() {
    for (let burst = 0; burst < 5; burst++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            
            for (let i = 0; i < 20; i++) {
                const sparkle = document.createElement('div');
                sparkle.textContent = '✨';
                sparkle.style.position = 'fixed';
                sparkle.style.left = x + 'px';
                sparkle.style.top = y + 'px';
                sparkle.style.fontSize = '20px';
                sparkle.style.zIndex = '10001';
                sparkle.style.pointerEvents = 'none';
                
                const angle = (Math.PI * 2 * i) / 20;
                const distance = 100;
                const endX = x + Math.cos(angle) * distance;
                const endY = y + Math.sin(angle) * distance;
                
                sparkle.style.animation = 'none';
                sparkle.animate([
                    { transform: 'translate(0, 0) scale(0)', opacity: 1 },
                    { transform: `translate(${endX - x}px, ${endY - y}px) scale(1.5)`, opacity: 0 }
                ], {
                    duration: 1000,
                    easing: 'ease-out'
                });
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 1000);
            }
        }, burst * 800);
    }
}

// Add dynamic CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiDrop {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) translateX(var(--drift, 0)) rotate(720deg);
            opacity: 0.3;
        }
    }
    
    @keyframes emojiFloat {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes sparkleExpand {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: scale(2) rotate(180deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add page load animation
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.8s ease-out';
    
    const fadeInStyle = document.createElement('style');
    fadeInStyle.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(fadeInStyle);
    
    // Add some initial sparkles
    setTimeout(() => {
        createInitialSparkles();
    }, 500);
});

function createInitialSparkles() {
    const sparkles = ['✨', '⭐', '🌟'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + 'vw';
            sparkle.style.top = Math.random() * 100 + 'vh';
            sparkle.style.fontSize = Math.random() * 30 + 15 + 'px';
            sparkle.style.zIndex = '5';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'twinkleFade 2s ease-out forwards';
            
            const twinkleStyle = document.createElement('style');
            twinkleStyle.textContent = `
                @keyframes twinkleFade {
                    0% {
                        opacity: 0;
                        transform: scale(0);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.5);
                    }
                    100% {
                        opacity: 0;
                        transform: scale(0);
                    }
                }
            `;
            document.head.appendChild(twinkleStyle);
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, i * 200);
    }
}
function goBack() {
    const surpriseSection = document.getElementById('surpriseSection');
    const button = document.querySelector('.mega-surprise-btn');
    
    // Hide the surprise section
    surpriseSection.classList.remove('active');
    
    // Re-enable the button
    button.disabled = false;
    button.style.opacity = '1';
    button.style.cursor = 'pointer';
}
