/**
 * FeliMaker Portfolio Script
 * Pure Vanilla JavaScript (No jQuery or other external libraries)
 * Supports dynamic bilingual switching (ES/EN) and dynamic project modal loading.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Language Toggle Logic
    // ==========================================================================
    const langToggle = document.getElementById('lang-toggle');

    // Typing words definition for both languages
    const esWords = [
        "Desarrollo Full-Stack",
        "Soluciones de IA",
        "Next.js & Node.js",
        "Arquitectura de Plataformas SaaS"
    ];
    const enWords = [
        "Full-Stack Development",
        "AI Solutions",
        "Next.js & Node.js",
        "SaaS Platform Architecture"
    ];

    // Check saved language on initialization and update metadata
    const savedLang = localStorage.getItem('lang');
    const isInitialSpanish = savedLang === 'es';
    if (isInitialSpanish) {
        document.body.classList.add('es-active');
    }
    updateSEOMetadata(!isInitialSpanish);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const isSpanish = document.body.classList.toggle('es-active');
            localStorage.setItem('lang', isSpanish ? 'es' : 'en');

            // Sync SEO metadata for search engine crawlers and social share links
            updateSEOMetadata(!isSpanish);

            // Reset the typing effect immediately to match the new language
            resetTypingEffect();
        });
    }

    // Function to dynamically update SEO tags for multilingual indexing and previews
    function updateSEOMetadata(isEnglish) {
        document.documentElement.lang = isEnglish ? 'en' : 'es';

        const title = isEnglish
            ? "Carlos | Senior Full Stack & AI Solutions Engineer"
            : "Carlos | Ingeniero Full Stack Senior & Ingeniero de Soluciones de IA";

        const description = isEnglish
            ? "Professional Portfolio of Carlos - Senior Full Stack Developer & AI Solutions Engineer. Over 12 years of experience."
            : "Portafolio profesional de Carlos - Senior Full Stack Developer & AI Solutions Engineer. Más de 12 años de experiencia liderando soluciones de desarrollo web e inteligencia artificial.";

        const keywords = isEnglish
            ? "Carlos, Portfolio, Software Developer, Full-Stack, AI, Next.js, Node.js, TypeScript"
            : "Carlos, Portafolio, Desarrollador de Software, Full-Stack, IA, Next.js, Node.js, TypeScript";

        document.title = title;

        const metaDesc = document.getElementById('meta-description');
        const metaKeywords = document.getElementById('meta-keywords');
        const ogTitle = document.getElementById('og-title');
        const ogDesc = document.getElementById('og-desc');
        const ogLocale = document.querySelector('meta[property="og:locale"]');
        const twitterTitle = document.getElementById('twitter-title');
        const twitterDesc = document.getElementById('twitter-desc');

        if (metaDesc) metaDesc.setAttribute('content', description);
        if (metaKeywords) metaKeywords.setAttribute('content', keywords);
        if (ogTitle) ogTitle.setAttribute('content', title);
        if (ogDesc) ogDesc.setAttribute('content', description);
        if (ogLocale) ogLocale.setAttribute('content', isEnglish ? 'en_US' : 'es_ES');
        if (twitterTitle) twitterTitle.setAttribute('content', title);
        if (twitterDesc) twitterDesc.setAttribute('content', description);
    }

    // ==========================================================================
    // 2. Mobile Menu Toggle
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isActive = mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Adjust bars for close visual indication
            const bars = mobileToggle.querySelectorAll('.bar');
            if (isActive) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on any menu link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');

                const bars = mobileToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // ==========================================================================
    // 3. Header Scroll Effect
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
    // 4. Dynamic Typing Effect in Hero Section
    // ==========================================================================
    const typedTextSpan = document.getElementById('typed-text');
    const typingSpeed = 80;
    const erasingSpeed = 40;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;
    let typingTimeout = null;

    function getActiveWords() {
        return document.body.classList.contains('es-active') ? esWords : enWords;
    }

    function type() {
        const words = getActiveWords();
        // Safeguard if index out of bounds on language toggle
        if (textArrayIndex >= words.length) textArrayIndex = 0;

        if (charIndex < words[textArrayIndex].length) {
            typedTextSpan.textContent += words[textArrayIndex].charAt(charIndex);
            charIndex++;
            typingTimeout = setTimeout(type, typingSpeed);
        } else {
            typingTimeout = setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        const words = getActiveWords();
        if (textArrayIndex >= words.length) textArrayIndex = 0;

        if (charIndex > 0) {
            typedTextSpan.textContent = words[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            typingTimeout = setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= words.length) textArrayIndex = 0;
            typingTimeout = setTimeout(type, typingSpeed + 500);
        }
    }

    function resetTypingEffect() {
        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }
        if (typedTextSpan) {
            typedTextSpan.textContent = '';
            charIndex = 0;
            textArrayIndex = 0;
            type();
        }
    }

    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    // ==========================================================================
    // 5. Scroll Spy Navigation (Active Link Trigger)
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');

    function scrollSpy() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const correspondingLink = document.getElementById(`link-${sectionId}`);

            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active');
                } else {
                    correspondingLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', scrollSpy);

    // ==========================================================================
    // 6. Vanilla JS Projects Filter
    // ==========================================================================
    const filterButtons = document.querySelectorAll('#projects-filter .filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';

                setTimeout(() => {
                    if (filterValue === 'all' || card.classList.contains(filterValue)) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                }, 200);
            });
        });
    });

    // ==========================================================================
    // 7. Glassmorphic Project Detail Modal & Live App Runner
    // ==========================================================================
    const modal = document.getElementById('project-modal');
    const modalContainer = modal ? modal.querySelector('.modal-container') : null;
    const modalClose = document.getElementById('modal-close');
    const modalContentArea = document.getElementById('modal-content-area');
    const projectDetailTriggers = document.querySelectorAll('.project-card');
    const launchAppButtons = document.querySelectorAll('.btn-launch-app');

    // Open Live App inside embedded viewport modal
    function openLiveAppModal(appUrl, appTitle) {
        if (!modal || !modalContentArea) return;
        if (modalContainer) {
            modalContainer.classList.add('modal-app-runner');
        }
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';

        modalContentArea.innerHTML = `
            <div class="app-runner-shell">
                <div class="app-runner-toolbar">
                    <div class="app-runner-title">
                        <span class="live-dot"></span>
                        <span>${appTitle}</span>
                    </div>
                    <div class="app-runner-controls">
                        <button type="button" class="app-runner-btn" id="app-runner-reload" title="Recargar / Reload">↻</button>
                        <a href="${appUrl}" target="_blank" rel="noopener noreferrer" class="app-runner-btn" title="Abrir en nueva pestaña / Open in new tab">↗</a>
                    </div>
                </div>
                <iframe class="app-runner-frame" id="app-runner-frame" src="${appUrl}" title="${appTitle}" loading="eager"></iframe>
            </div>
        `;

        const reloadBtn = document.getElementById('app-runner-reload');
        const iframe = document.getElementById('app-runner-frame');
        if (reloadBtn && iframe) {
            reloadBtn.addEventListener('click', () => {
                iframe.src = iframe.src;
            });
        }
    }

    launchAppButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const appUrl = btn.getAttribute('data-app-url');
            const appTitle = btn.getAttribute('data-app-title') || 'Live App';
            if (appUrl) {
                openLiveAppModal(appUrl, appTitle);
            }
        });
    });

    // Accessibility Helper: Activate clickable items via keyboard (Enter/Space)
    function handleKeyboardActivation(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault(); // Avoid page scroll on spacebar press
            this.click();
        }
    }

    projectDetailTriggers.forEach(card => {
        card.addEventListener('keydown', handleKeyboardActivation);
        card.addEventListener('click', (e) => {
            // Prevent execution if clicking other links or direct launch buttons
            if (e.target.closest('a') || e.target.closest('.btn-launch-app')) return;

            if (modalContainer) {
                modalContainer.classList.remove('modal-app-runner');
            }

            const projectFilePath = card.getAttribute('data-project-file');
            if (!projectFilePath) return;

            // Open Modal
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Lock background scroll
            modalContentArea.innerHTML = '<div class="modal-spinner"></div>'; // Show loader

            // Fetch the details html file content
            fetch(projectFilePath)
                .then(response => {
                    if (!response.ok) throw new Error("No se pudo recuperar la información del proyecto.");
                    return response.text();
                })
                .then(htmlText => {
                    // Create parser to extract specific section content
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(htmlText, 'text/html');

                    // Grab target container contents
                    const portfolioInfo = doc.querySelector('.portfolio-info') || doc.querySelector('#main') || doc.body;

                    if (portfolioInfo) {
                        let contentHtml = portfolioInfo.innerHTML;

                        // Replace relative image paths from project pages since they reside inside "projects/"
                        // Example: "../assets/img/..." -> "assets/img/..."
                        contentHtml = contentHtml.replace(/\.\.\/assets\//g, 'assets/');

                        // Insert clean modern structures
                        modalContentArea.innerHTML = `
                            <div class="modal-project-details">
                                ${contentHtml}
                            </div>
                        `;
                    } else {
                        modalContentArea.innerHTML = `<p class="error-text">No project details content could be parsed.</p>`;
                    }
                })
                .catch(error => {
                    modalContentArea.innerHTML = `<p class="error-text">Error: ${error.message}</p>`;
                });
        });
    });

    // Close Modal Callback
    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Unlock background scroll
        setTimeout(() => {
            if (modalContainer) {
                modalContainer.classList.remove('modal-app-runner');
            }
            modalContentArea.innerHTML = '';
        }, 300);
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            // Close if clicking exact backdrop background wrapper
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Escape Key Close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // ==========================================================================
    // 7.2. Glassmorphic Certification Detail Modal (Vanilla JS Ajax Loading)
    // ==========================================================================
    const certDetailTriggers = document.querySelectorAll('.cert-card');

    certDetailTriggers.forEach(card => {
        card.addEventListener('keydown', handleKeyboardActivation);
        card.addEventListener('click', (e) => {
            // Prevent execution if clicking other links or direct buttons
            if (e.target.closest('a')) return;

            const certFilePath = card.getAttribute('data-cert-file');
            if (!certFilePath) return;

            // Open Modal
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Lock background scroll
            modalContentArea.innerHTML = '<div class="modal-spinner"></div>'; // Show loader

            // Fetch the details html file content
            fetch(certFilePath)
                .then(response => {
                    if (!response.ok) throw new Error("No se pudo recuperar la información de la certificación.");
                    return response.text();
                })
                .then(htmlText => {
                    // Create parser to extract specific section content
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(htmlText, 'text/html');

                    // Grab target container contents
                    const portfolioInfo = doc.querySelector('.portfolio-info') || doc.querySelector('#main') || doc.body;

                    if (portfolioInfo) {
                        let contentHtml = portfolioInfo.innerHTML;

                        // Replace relative image paths if necessary
                        contentHtml = contentHtml.replace(/\.\.\/assets\//g, 'assets/');

                        // Insert clean structures
                        modalContentArea.innerHTML = `
                            <div class="modal-project-details">
                                ${contentHtml}
                            </div>
                        `;
                    } else {
                        modalContentArea.innerHTML = `<p class="error-text">No certification details content could be parsed.</p>`;
                    }
                })
                .catch(error => {
                    modalContentArea.innerHTML = `<p class="error-text">Error: ${error.message}</p>`;
                });
        });
    });

    // ==========================================================================
    // 8. Contact Form Validation & Mock Feedback Submission
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');
    const alertIcon = document.getElementById('alert-icon');
    const alertText = document.getElementById('alert-text');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Form Fields
            const nameField = document.getElementById('name');
            const emailField = document.getElementById('email');
            const subjectField = document.getElementById('subject');
            const messageField = document.getElementById('message');

            let isFormValid = true;
            const isEnglish = !document.body.classList.contains('es-active');

            // Name validation
            if (!nameField.value.trim()) {
                showFieldError(nameField, true);
                isFormValid = false;
            } else {
                showFieldError(nameField, false);
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailField.value.trim() || !emailRegex.test(emailField.value.trim())) {
                showFieldError(emailField, true);
                isFormValid = false;
            } else {
                showFieldError(emailField, false);
            }

            // Subject validation
            if (!subjectField.value.trim()) {
                showFieldError(subjectField, true);
                isFormValid = false;
            } else {
                showFieldError(subjectField, false);
            }

            // Message validation
            if (!messageField.value.trim()) {
                showFieldError(messageField, true);
                isFormValid = false;
            } else {
                showFieldError(messageField, false);
            }

            if (isFormValid) {
                // If running locally from file system, standard submit is required to bypass CORS restrictions
                if (window.location.protocol === 'file:') {
                    contactForm.submit();
                    return;
                }

                // Submit Form using Fetch to FormSubmit.co
                const submitBtn = document.getElementById('btn-submit-form');
                const originalBtnHtml = submitBtn.innerHTML;

                submitBtn.disabled = true;
                submitBtn.innerHTML = isEnglish ?
                    'Sending... <div class="modal-spinner" style="width: 16px; height: 16px; margin: 0 0 0 10px; border-width: 2px; display: inline-block;"></div>' :
                    'Enviando... <div class="modal-spinner" style="width: 16px; height: 16px; margin: 0 0 0 10px; border-width: 2px; display: inline-block;"></div>';

                const formData = new FormData(contactForm);
                const formEmail = atob(contactForm.getAttribute('data-email'));

                fetch("https://formsubmit.co/ajax/" + formEmail, {
                    method: "POST",
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                    .then(response => {
                        if (response.ok) {
                            return response.json();
                        }
                        throw new Error("Network response error.");
                    })
                    .then(data => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnHtml;

                        const successMsg = isEnglish ?
                            "Your message has been sent successfully! I will get in touch soon." :
                            "¡Tu mensaje ha sido enviado con éxito! Me pondré en contacto contigo pronto.";

                        triggerAlert(true, successMsg);
                        contactForm.reset();
                    })
                    .catch(error => {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnHtml;

                        const errorMsg = isEnglish ?
                            "There was an error sending your message. Please try again later." :
                            "Hubo un error al enviar tu mensaje. Por favor, inténtalo de nuevo más tarde.";
                        triggerAlert(false, errorMsg);
                    });
            } else {
                const errorMsg = isEnglish ?
                    "Please correct the highlighted fields before submitting." :
                    "Por favor, corrige los campos resaltados antes de enviar.";
                triggerAlert(false, errorMsg);
            }
        });

        // Helper to toggle visual invalid validation classes
        function showFieldError(inputElement, show) {
            const errorSpan = document.getElementById(`error-${inputElement.id}`);
            if (show) {
                inputElement.classList.add('invalid');
                if (errorSpan) errorSpan.style.display = 'block';
            } else {
                inputElement.classList.remove('invalid');
                if (errorSpan) errorSpan.style.display = 'none';
            }
        }

        // Helper to trigger alert panel banner
        function triggerAlert(isSuccess, message) {
            formAlert.className = 'form-alert'; // Reset classes

            if (isSuccess) {
                formAlert.classList.add('success');
                alertIcon.innerHTML = '✓';
            } else {
                formAlert.classList.add('error');
                alertIcon.innerHTML = '⚠';
            }

            alertText.textContent = message;
            formAlert.classList.remove('hidden');

            // Autohide alert if success after 6 seconds
            if (isSuccess) {
                setTimeout(() => {
                    formAlert.classList.add('hidden');
                }, 6000);
            }
        }
    }

    // ==========================================================================
    // 9. Download CV in PDF (Modal Selector Trigger)
    // ==========================================================================
    const downloadCvBtn = document.getElementById('download-cv');
    if (downloadCvBtn && modal && modalContentArea) {
        downloadCvBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Open Modal
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Lock background scroll
            
            // Populate Modal Content with Premium CV options
            modalContentArea.innerHTML = `
                <div class="cv-modal-content">
                    <h3 class="cv-modal-title">
                        <span class="lang-es">Selecciona una Versión de CV</span>
                        <span class="lang-en">Select a CV Version</span>
                    </h3>
                    <p class="cv-modal-subtitle">
                        <span class="lang-es">Elige el estilo visual que mejor se adapte a tus necesidades de lectura o impresión.</span>
                        <span class="lang-en">Choose the visual style that best matches your reading or printing needs.</span>
                    </p>
                    <div class="cv-options-grid">
                        <a href="/cv/green.html" target="_blank" class="cv-card card-green" id="cv-card-green">
                            <div class="cv-card-icon">🟢</div>
                            <div class="cv-card-info">
                                <h4 class="cv-card-title">
                                    <span class="lang-es">Versión Verde (Emerald)</span>
                                    <span class="lang-en">Green Version (Emerald)</span>
                                </h4>
                                <p class="cv-card-desc">
                                    <span class="lang-es">Diseño profesional en verde esmeralda con una estética moderna e interactiva.</span>
                                    <span class="lang-en">Professional design in emerald green with a modern and interactive aesthetic.</span>
                                </p>
                            </div>
                            <div class="cv-card-action">
                                <span class="lang-es">Ver CV Verde</span>
                                <span class="lang-en">View Green CV</span>
                            </div>
                        </a>
                        <a href="/cv/ver1.html" target="_blank" class="cv-card card-indigo" id="cv-card-indigo">
                            <div class="cv-card-icon">🔵</div>
                            <div class="cv-card-info">
                                <h4 class="cv-card-title">
                                    <span class="lang-es">Versión Clásica (Indigo)</span>
                                    <span class="lang-en">Classic Version (Indigo)</span>
                                </h4>
                                <p class="cv-card-desc">
                                    <span class="lang-es">Estilo tradicional en tono índigo, optimizado para impresión y lectura formal.</span>
                                    <span class="lang-en">Traditional style in indigo tone, optimized for printing and formal reading.</span>
                                </p>
                            </div>
                            <div class="cv-card-action">
                                <span class="lang-es">Ver CV Clásico</span>
                                <span class="lang-en">View Classic CV</span>
                            </div>
                        </a>
                    </div>
                </div>
            `;

            // Attach event listeners to close modal when clicking on a CV option
            const greenCv = document.getElementById('cv-card-green');
            const classicCv = document.getElementById('cv-card-indigo');
            if (greenCv) greenCv.addEventListener('click', closeModal);
            if (classicCv) classicCv.addEventListener('click', closeModal);
        });
    }

    // ==========================================================================
    // 10. Email Protection (Anti-Spam Decryption)
    // ==========================================================================
    // Decrypt all protected emails on load
    document.querySelectorAll('.protected-email').forEach(el => {
        const encoded = el.getAttribute('data-email');
        if (encoded) {
            const email = atob(encoded);
            el.href = 'mailto:' + email;
            if (el.textContent.trim() === 'email...' || el.textContent.trim() === 'felicoach.usa@gmail.com') {
                el.textContent = email;
            }
        }
    });

    // Dynamic Form action resolution
    const contactFormEl = document.getElementById('contact-form');
    if (contactFormEl) {
        const encodedForm = contactFormEl.getAttribute('data-email');
        if (encodedForm) {
            contactFormEl.action = "https://formsubmit.co/" + atob(encodedForm);
        }
    }

    // ==========================================================================
    // 11. Scroll Reveal Animations (Intersection Observer & Staggering)
    // ==========================================================================
    // Inject reveal classes dynamically on matching layout items
    const revealSelectors = 'section, .timeline-block, .project-card, .skills-card, .contact-info-block, .contact-form, .profile-card-wrapper';
    document.querySelectorAll(revealSelectors).forEach(el => {
        el.classList.add('scroll-reveal');
    });

    // Apply staggered delays to sibling lists (skills, timeline, projects)
    const staggerSelectors = '.skills-card, .project-card, .contact-info-block, .timeline-block';
    document.querySelectorAll(staggerSelectors).forEach(el => {
        const parent = el.parentNode;
        if (parent) {
            const siblings = Array.from(parent.children).filter(child => child.matches(staggerSelectors));
            const index = siblings.indexOf(el);
            if (index > 0) {
                el.style.transitionDelay = `${index * 0.12}s`;
            }
        }
    });

    // Set up observer (responsive rootMargin to trigger faster on mobile viewports)
    const isMobile = window.innerWidth <= 768;
    const revealOptions = {
        root: null,
        rootMargin: isMobile ? '0px 0px -25px 0px' : '0px 0px -100px 0px', // Trigger quicker on mobile
        threshold: isMobile ? 0.02 : 0.08
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, revealOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================================================
    // 12. 3D Card Tilt & Interactive Sheen Tracking (Only enable on desktop/hover-capable devices)
    const tiltCards = document.querySelectorAll('.project-card, .skills-card, .profile-card');

    if (window.matchMedia('(hover: hover)').matches) {
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                // Limit tilt angles (max 12deg tilt along X and Y axes)
                const rotateX = ((centerY - y) / centerY) * 12;
                const rotateY = ((x - centerX) / centerX) * 12;

                // Set css variables for the moving radial sheen glare light source
                const sheenX = (x / rect.width) * 100;
                const sheenY = (y / rect.height) * 100;

                card.style.setProperty('--sheen-x', `${sheenX}%`);
                card.style.setProperty('--sheen-y', `${sheenY}%`);

                // Update 3D transform and scale elevation
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.015)`;

                // Apply neon green border overrides dynamically on tilt hover
                card.style.borderColor = 'var(--primary-green)';
                card.style.boxShadow = `0 20px 40px rgba(18, 214, 64, 0.18), 0 0 20px rgba(18, 214, 64, 0.05)`;
            });

            card.addEventListener('mouseleave', () => {
                // Restore default styles
                card.style.transform = '';
                card.style.borderColor = '';
                card.style.boxShadow = '';
                card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.6s ease, box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            });

            card.addEventListener('mouseenter', () => {
                // Disable transitions during tracking to avoid latency / input lag
                card.style.transition = 'none';
            });
        });
    }

    // ==========================================================================
    // 13. Floating WhatsApp Button Vibration Timer
    // ==========================================================================
    setTimeout(() => {
        const whatsappBtns = document.querySelectorAll('.whatsapp-float');
        whatsappBtns.forEach(btn => {
            btn.classList.add('whatsapp-vibrate');
        });
    }, 15000);
});
