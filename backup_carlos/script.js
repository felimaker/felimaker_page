/**
 * FeliMaker Portfolio Script
 * Dynamic functionality, animations and interactivity.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Mobile Menu Toggle
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on any link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // 2. Header Scroll Effect
    // ==========================================================================
    const header = document.getElementById('main-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 3. Typing Effect in Hero Section
    // ==========================================================================
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = [
        "Desarrollador Full-Stack",
        "Especialista en CI/CD",
        "Creador de Soluciones Cloud",
        "Apasionado por la Automatización"
    ];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000; // Delay between words
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    if (typedTextSpan) {
        // Start typing delay
        setTimeout(type, 1000);
    }

    // ==========================================================================
    // 4. Mouse-tracking Glow Effect on Cards
    // ==========================================================================
    const platformCards = document.querySelectorAll('.platform-card');

    platformCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside the element.
            const y = e.clientY - rect.top;  // y coordinate inside the element.

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ==========================================================================
    // 5. Active Link Highlight & Progress Bar Trigger (Intersection Observer)
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3 // Highlight when 30% of the section is visible
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');

                // Update Nav Active State
                navItems.forEach(item => {
                    if (item.getAttribute('href') === `#${activeId}`) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });

                // Trigger Progress Bars Animation if section is skills
                if (activeId === 'habilidades') {
                    animateProgressBars();
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    function animateProgressBars() {
        const progressFills = document.querySelectorAll('.progress-bar-fill');
        progressFills.forEach(fill => {
            const targetWidth = fill.style.width;
            fill.style.width = '0'; // reset for re-animation
            setTimeout(() => {
                fill.style.width = targetWidth;
            }, 100);
        });
    }

    // ==========================================================================
    // 6. Premium Contact Form Validator & Simulation
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');
    const alertIcon = document.getElementById('alert-icon');
    const alertText = document.getElementById('alert-text');
    const btnSubmit = document.getElementById('btn-submit-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Clear previous errors
            const inputs = contactForm.querySelectorAll('.form-input');
            inputs.forEach(input => input.classList.remove('invalid'));
            formAlert.classList.add('hidden');
            formAlert.className = 'form-alert hidden'; // Reset classes

            let isValid = true;

            // Simple validation rules
            inputs.forEach(input => {
                if (input.required && !input.value.trim()) {
                    input.classList.add('invalid');
                    isValid = false;
                }

                if (input.type === 'email' && input.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value.trim())) {
                        input.classList.add('invalid');
                        isValid = false;
                    }
                }
            });

            if (!isValid) {
                showAlert('error', '⚠️ Por favor, corrige los campos marcados en rojo.');
                return;
            }

            // Simulate form submission (Premium Loading State)
            btnSubmit.classList.add('loading');
            btnSubmit.innerHTML = 'Enviando... <span class="spinner">⏳</span>';

            try {
                // Simulate network latency of 1.5s
                await new Promise((resolve) => setTimeout(resolve, 1500));

                showAlert('success', '✅ ¡Mensaje enviado con éxito! Muchas gracias, te contactaré a la brevedad.');
                contactForm.reset();
            } catch (err) {
                showAlert('error', '❌ Ocurrió un error al enviar el mensaje. Inténtalo de nuevo.');
            } finally {
                btnSubmit.classList.remove('loading');
                btnSubmit.innerHTML = 'Enviar Mensaje <span class="submit-icon">✉</span>';
            }
        });
    }

    function showAlert(type, message) {
        formAlert.classList.remove('hidden');
        if (type === 'success') {
            formAlert.classList.add('success');
        } else {
            formAlert.classList.add('error');
        }
        alertText.textContent = message;
    }

    // ==========================================================================
    // 7. Interactive Project Filters
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterBtns.length > 0 && projectCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Change active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');

                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.classList.remove('hide');
                        // Small timeout to allow browser layout calculation before opacity animation
                        setTimeout(() => {
                            card.classList.remove('fade-out');
                        }, 50);
                    } else {
                        card.classList.add('fade-out');
                        // Hide element after fade animation ends (0.4s)
                        setTimeout(() => {
                            if (card.classList.contains('fade-out')) {
                                card.classList.add('hide');
                            }
                        }, 400);
                    }
                });
            });
        });
    }

    // ==========================================================================
    // 8. Timeline Item Scroll Reveal
    // ==========================================================================
    const timelineItems = document.querySelectorAll('.timeline-item');

    if (timelineItems.length > 0) {
        const timelineObserverOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.15
        };

        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, timelineObserverOptions);

        timelineItems.forEach(item => {
            timelineObserver.observe(item);
        });
    }
});
