document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('is-active');
            mobileNav.classList.toggle('is-open');
            
            const isOpen = mobileNav.classList.contains('is-open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
            
            // Prevent scrolling on body when menu is open
            if (isOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu on link click
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('is-active');
                mobileNav.classList.remove('is-open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Dashboard Micro-interaction (Scroll Reveal & Animation)
    const dashboardMockup = document.getElementById('dashboard-mockup');
    const scoreValue = document.getElementById('score-value');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    let animationTriggered = false;

    if (dashboardMockup && scoreValue && skillBars.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animationTriggered) {
                    animationTriggered = true;
                    observer.disconnect();
                    
                    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    
                    // Always set the final width for skill bars (CSS transition handles it)
                    skillBars.forEach(bar => {
                        const target = bar.getAttribute('data-target');
                        if (target) {
                            if (prefersReducedMotion) {
                                bar.style.transition = 'none'; // Disable transition
                            }
                            bar.style.width = target + '%';
                        }
                    });

                    const targetScore = 82;

                    if (prefersReducedMotion) {
                        // Skip JS counter animation
                        scoreValue.textContent = targetScore;
                        return;
                    }

                    // Animate Readiness Score Counter (0 to 82)
                    const duration = 1500; // 1.5 seconds
                    const frameDuration = 1000 / 60;
                    const totalFrames = Math.round(duration / frameDuration);
                    
                    let frame = 0;
                    
                    const counter = setInterval(() => {
                        frame++;
                        // Simple ease-out calculation
                        const progress = frame / totalFrames;
                        const easeOut = 1 - Math.pow(1 - progress, 3);
                        
                        const currentScore = Math.round(targetScore * easeOut);
                        scoreValue.textContent = currentScore;
                        
                        if (frame === totalFrames) {
                            clearInterval(counter);
                            scoreValue.textContent = targetScore;
                        }
                    }, frameDuration);
                }
            });
        }, {
            threshold: 0.3 // Trigger when 30% of the mockup is visible
        });

        observer.observe(dashboardMockup);
    }

    // 3. Easter Egg
    const easterEggTrigger = document.getElementById('easter-egg-trigger');
    if (easterEggTrigger) {
        let isEasterEggActive = false;
        const originalHTML = '<span class="score-value" id="score-value">82</span><span class="score-percent">%</span>';
        
        const triggerEasterEgg = () => {
            const currentScore = document.getElementById('score-value');
            // Only allow after initial animation is fully complete (score is exactly 82)
            if (isEasterEggActive || !currentScore || currentScore.textContent !== '82') return;
            
            isEasterEggActive = true;
            easterEggTrigger.innerHTML = '<span class="score-message">You found the<br>extra 18%.</span>';
            
            setTimeout(() => {
                easterEggTrigger.innerHTML = originalHTML;
                isEasterEggActive = false;
            }, 2000);
        };

        easterEggTrigger.addEventListener('click', triggerEasterEgg);
        easterEggTrigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerEasterEgg();
            }
        });
    }
});
