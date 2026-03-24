// ========================================
// ZENLESS ZONE ZERO FAN SITE
// JavaScript Functionality
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.textContent = '☰';
            }
        });
    });

    // Countdown Timer - Updated for April 24, 2026
    function updateCountdown() {
        // Next major event: Update 2.8 "Echo of the Void" on May 1, 2026
        const nextUpdate = new Date('2026-05-01T10:00:00');
        const now = new Date();
        const diff = nextUpdate - now;

        if (diff > 0) {
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        } else {
            // Event has started, show message
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            const countdownText = document.getElementById('countdownEventName');
            if (countdownText) {
                countdownText.textContent = '🎉 Событие \"Эхо Пустоты\" уже началось! 🎉';
                countdownText.style.color = '#ff6b00';
                countdownText.style.fontWeight = 'bold';
            }
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Character Filter Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const characterCards = document.querySelectorAll('.character-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.dataset.tab;

            characterCards.forEach(card => {
                if (filter === 'all' || card.dataset.element === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.6s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Newsletter Form Submission
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            // Show success message
            alert(`Спасибо за подписку! Новости будут приходить на: ${email}`);
            newsletterForm.reset();
        });
    }

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header Background on Scroll
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    });

    // Animate Elements on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe event cards, character cards, and news cards
    document.querySelectorAll('.event-card, .character-card, .news-card, .stat-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Animated Counter for Stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                if (target >= 1000000) {
                    element.textContent = (start / 1000000).toFixed(1) + 'M+';
                } else if (target >= 1000) {
                    element.textContent = Math.floor(start / 1000) + ',' + Math.floor((start % 1000) / 100) + '+';
                } else {
                    element.textContent = Math.floor(start) + '+';
                }
                requestAnimationFrame(updateCounter);
            } else {
                if (target >= 1000000) {
                    element.textContent = (target / 1000000).toFixed(1) + 'M+';
                } else if (target >= 1000) {
                    element.textContent = '1,250,000+';
                } else {
                    element.textContent = target + '+';
                }
            }
        }
        
        updateCounter();
    }

    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.community-stats');
    let counterAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimated) {
                counterAnimated = true;
                const playerCountEl = document.getElementById('playerCount');
                if (playerCountEl) {
                    animateCounter(playerCountEl, 3500000);
                }
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Event Card Hover Effect Enhancement
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // Character Card Click Effect
    document.querySelectorAll('.character-card').forEach(card => {
        card.addEventListener('click', function() {
            const charName = this.querySelector('h3').textContent;
            console.log(`Character selected: ${charName}`);
            // You can add modal or detailed view here
        });
    });

    // Add loading animation completion
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    // Easter Egg - Konami Code
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Activate easter egg
                document.body.style.animation = 'pulse 0.5s ease 3';
                alert('🎮 Секретный код активирован! Вы настоящий Прокси! ⚡');
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    console.log('%c ZENLESS ZONE ZERO FAN PORTAL ', 'background: #ff6b00; color: #fff; font-size: 20px; padding: 10px;');
    console.log('Welcome, Proxy! 🎮⚡');
});

// Add pulse animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(1.3); }
    }
`;
document.head.appendChild(style);
