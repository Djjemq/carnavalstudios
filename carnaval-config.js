/* ===================================================
           ⚙️ CONFIGURACIÓN GENERAL DEL SITIO — EDITA AQUÍ
           =================================================== */
        const SITE_CONFIG = {

            // --- Imágenes principales del globo y la nube ---
            images: {
                balloon: 'globoCS.png',              // globo fijo (secciones de arriba)
                balloonFinal: 'globoCS.png',          // globo de la sección final
                cloud: 'nube.png',                    // nube real del Hero (deja "" para usar el emoji ☁️)
                questionsCollage: 'brainstorm.png',   // imagen única del equipo en la sección "Analyze / Questions"
                finalBackground: 'campo_cielo_convertido.png'  // foto de fondo donde "aterriza" el globo
            },

            // --- Íconos: deja "" para usar el emoji por defecto ---
            // Cuando tengas un archivo nuevo, solo cambia la ruta aquí.
            icons: {
                // Sección "Analyze"
                audience: 'Audience_trim.png',
                goals: 'Goals_trim.png',
                organization: 'Organization_trim.png',
                context: 'Context.png',
                tools: 'Tools.png',
                // Círculo central "Our Services"
                servicesMain: 'our services.png',
                // Tarjetas de servicios
                needs: 'needs_assessment.png',
                onboarding: 'onboarding.png',
                micro: 'microlearning.png',
                video: 'Audiovisual_production.png',
                presentations: 'interactive presentation.png',
                podcast: 'Podcast_trim.png',
                simulations: 'simulation.png',
                lms: 'adm and support lms.png'
            },

            // --- Globo: velocidad de descenso al hacer scroll ---
            // Más bajo = el globo baja más lento. Más alto = baja más rápido.
            balloonScrollSpeed: 0.7,

            // --- Formulario de contacto ---
            // Opción A (recomendada): crea una cuenta gratis en https://formspree.io,
            // crea un formulario y pega aquí la URL que te dan
            // (algo como 'https://formspree.io/f/xxxxxxxx'). Los mensajes te llegarán al email.
            // Opción B: deja esto vacío ('') y el formulario se abrirá como un
            // correo prellenado usando el programa de correo del visitante.
            contactFormAction: '',
            contactFormEmail: 'djjemq@gmail.com',

            // --- Sección "Nuestros Trabajos" ---
            // Agrega, edita o borra proyectos aquí. "image" es opcional: déjalo
            // vacío ('') para mostrar el emoji de "emoji" como marcador de posición.
            works: [
                { title: 'Corporate Onboarding Series', category: 'Video & E-Learning', image: '', emoji: '🎬' },
                { title: 'Interactive Compliance Training', category: 'Interactive Presentation', image: '', emoji: '📊' },
                { title: 'Leadership Podcast Series', category: 'Podcast Production', image: '', emoji: '🎙️' },
                { title: 'VR Safety Simulation', category: 'Simulation', image: '', emoji: '🥽' }
            ]
        };

        const translations = {
            en: {
                menu_home: "Home", menu_analyze: "Analyze", menu_design: "Design",
                menu_implement: "Implement", menu_evaluate: "Evaluate", menu_contact: "Contact",
                menu_clients: "Clients", menu_team: "Team", menu_works: "Our Works",
                hero_subtitle: "Your partner for learning, media, and creative solutions.",
                label_analyze: "Analyze", label_design: "Design", label_implement: "Implement",
                label_clients: "Clients", label_team: "Team", label_works: "Our Works",
                clients_title: "Our Clients",
                team_title: "The Team",
                works_title: "Our Works",
                works_subtitle: "A selection of projects we've brought to life",
                analyze_title: "We thoroughly analyze",
                analyze_subtitle: "your organization, goals, audience, and context using agile methods and diverse tools",
                pillar_audience: "Audience", pillar_goals: "Goals", pillar_org: "Organization",
                pillar_context: "Context", pillar_tools: "Tools",
                keep_scrolling: "Keep scrolling",
                q1: "What is the core of your business?",
                q2: "What indicators do you want to impact?",
                q3: "What skills do your employees need to develop?",
                q4: "What problems do they want to solve?",
                design_title: "We design and develop",
                design_subtitle: "personalized learning experiences focused on specific objectives to achieve a meaningful impact.",
                our_services: "Our Services",
                svc_needs: "Needs Assessment", svc_onboarding: "Onboarding Modules",
                svc_micro: "Microlearning", svc_video: "Learning and Corporate Videos",
                svc_presentations: "Interactive Presentations", svc_podcast: "Podcast",
                svc_simulations: "Simulations", svc_lms: "ADM and Support LMS",
                implement_big: "Implement",
                implement_1: "We ensure the best integration of the learning resources produced. It is ready to launch!",
                implement_2: "We can implement on LMS platforms, such as TalentLMS.",
                implement_3: "We can also implement on specific devices such as cell phones, laptops, or desktops, or with a custom solution.",
                eval_title: "Evaluate",
                eval_desc: "Measurement enables ongoing tracking of progress and effectiveness.",
                eval_framework: "Framework",
                eval_framework_desc: "We implement a structured approach to assess multiple dimensions of learning initiatives.",
                eval_metrics: "Key Metrics",
                eval_metrics_desc: "Our framework captures user perception, learning outcomes, and behavioral changes.",
                eval_impact: "Business Impact",
                eval_impact_desc: "We measure how these changes translate into tangible results for the organization.",
                cta_title: "Ready to create your own experience?",
                back_to_top: "Back to Top",
                contact_name: "Name", contact_name_ph: "John Doe",
                contact_email: "Email", contact_email_ph: "john@email.com",
                contact_subject: "Subject", contact_subject_ph: "Project inquiry",
                contact_message: "Message", contact_message_ph: "Tell us about your project...",
                contact_submit: "Send Message",
                contact_success: "Thanks! Your message has been sent.",
                contact_error: "Something went wrong. Please try again."
            },
            es: {
                menu_home: "Inicio", menu_analyze: "Analizar", menu_design: "Diseñar",
                menu_implement: "Implementar", menu_evaluate: "Evaluar", menu_contact: "Contacto",
                menu_clients: "Clientes", menu_team: "Equipo", menu_works: "Nuestros Trabajos",
                hero_subtitle: "Tu socio para el aprendizaje, los medios y soluciones creativas.",
                label_analyze: "Analizar", label_design: "Diseñar", label_implement: "Implementar",
                label_clients: "Clientes", label_team: "Equipo", label_works: "Nuestros Trabajos",
                clients_title: "Nuestros Clientes",
                team_title: "El Equipo",
                works_title: "Nuestros Trabajos",
                works_subtitle: "Una selección de proyectos que hemos hecho realidad",
                analyze_title: "Analizamos a fondo",
                analyze_subtitle: "tu organización, objetivos, audiencia y contexto utilizando métodos ágiles y diversas herramientas",
                pillar_audience: "Audiencia", pillar_goals: "Objetivos", pillar_org: "Organización",
                pillar_context: "Contexto", pillar_tools: "Herramientas",
                keep_scrolling: "Sigue bajando",
                q1: "¿Cuál es el núcleo de tu negocio?",
                q2: "¿Qué indicadores quieres impactar?",
                q3: "¿Qué habilidades necesitan desarrollar tus empleados?",
                q4: "¿Qué problemas quieren resolver?",
                design_title: "Diseñamos y desarrollamos",
                design_subtitle: "experiencias de aprendizaje personalizadas enfocadas en objetivos específicos para lograr un impacto significativo.",
                our_services: "Nuestros Servicios",
                svc_needs: "Evaluación de Necesidades", svc_onboarding: "Módulos de Bienvenida",
                svc_micro: "Microaprendizaje", svc_video: "Videos de Aprendizaje y Corporativos",
                svc_presentations: "Presentaciones Interactivas", svc_podcast: "Podcast",
                svc_simulations: "Simulaciones", svc_lms: "Admin y Soporte LMS",
                implement_big: "Implementar",
                implement_1: "Aseguramos la mejor integración de los recursos de aprendizaje producidos. ¡Está listo para lanzarse!",
                implement_2: "Podemos implementar en plataformas LMS, como TalentLMS.",
                implement_3: "También podemos implementar en dispositivos específicos como celulares, laptops o desktops, o con una solución personalizada.",
                eval_title: "Evaluar",
                eval_desc: "La medición permite un seguimiento continuo del progreso y la efectividad.",
                eval_framework: "Marco de Trabajo",
                eval_framework_desc: "Implementamos un enfoque estructurado para evaluar múltiples dimensiones de las iniciativas de aprendizaje.",
                eval_metrics: "Métricas Clave",
                eval_metrics_desc: "Nuestro marco captura la percepción del usuario, los resultados de aprendizaje y los cambios de comportamiento.",
                eval_impact: "Impacto en el Negocio",
                eval_impact_desc: "Medimos cómo estos cambios se traducen en resultados tangibles para la organización.",
                cta_title: "¿Listo para crear tu propia experiencia?",
                back_to_top: "Volver Arriba",
                contact_name: "Nombre", contact_name_ph: "Juan Pérez",
                contact_email: "Correo", contact_email_ph: "juan@correo.com",
                contact_subject: "Asunto", contact_subject_ph: "Consulta de proyecto",
                contact_message: "Mensaje", contact_message_ph: "Cuéntanos sobre tu proyecto...",
                contact_submit: "Enviar Mensaje",
                contact_success: "¡Gracias! Tu mensaje fue enviado.",
                contact_error: "Algo salió mal. Intenta de nuevo."
            },
            fr: {
                menu_home: "Accueil", menu_analyze: "Analyser", menu_design: "Concevoir",
                menu_implement: "Implémenter", menu_evaluate: "Évaluer", menu_contact: "Contact",
                menu_clients: "Clients", menu_team: "Équipe", menu_works: "Nos Travaux",
                hero_subtitle: "Votre partenaire pour l'apprentissage, les médias et les solutions créatives.",
                label_analyze: "Analyser", label_design: "Concevoir", label_implement: "Implémenter",
                label_clients: "Clients", label_team: "Équipe", label_works: "Nos Travaux",
                clients_title: "Nos Clients",
                team_title: "L'Équipe",
                works_title: "Nos Travaux",
                works_subtitle: "Une sélection de projets que nous avons réalisés",
                analyze_title: "Nous analysons en profondeur",
                analyze_subtitle: "votre organisation, vos objectifs, votre audience et votre contexte en utilisant des méthodes agiles et divers outils",
                pillar_audience: "Audience", pillar_goals: "Objectifs", pillar_org: "Organisation",
                pillar_context: "Contexte", pillar_tools: "Outils",
                keep_scrolling: "Continuez à défiler",
                q1: "Quel est le cœur de votre entreprise?",
                q2: "Quels indicateurs voulez-vous impacter?",
                q3: "Quelles compétences vos employés doivent-ils développer?",
                q4: "Quels problèmes veulent-ils résoudre?",
                design_title: "Nous concevons et développons",
                design_subtitle: "des expériences d'apprentissage personnalisées axées sur des objectifs spécifiques pour avoir un impact significatif.",
                our_services: "Nos Services",
                svc_needs: "Évaluation des Besoins", svc_onboarding: "Modules d'Intégration",
                svc_micro: "Micro-Apprentissage", svc_video: "Vidéos d'Apprentissage et Corporatives",
                svc_presentations: "Présentations Interactives", svc_podcast: "Podcast",
                svc_simulations: "Simulations", svc_lms: "Admin et Support LMS",
                implement_big: "Implémenter",
                implement_1: "Nous assurons la meilleure intégration des ressources d'apprentissage produites. C'est prêt à être lancé!",
                implement_2: "Nous pouvons implémenter sur des plateformes LMS, comme TalentLMS.",
                implement_3: "Nous pouvons aussi implémenter sur des appareils spécifiques comme des téléphones, ordinateurs portables ou de bureau, ou avec une solution personnalisée.",
                eval_title: "Évaluer",
                eval_desc: "La mesure permet un suivi continu des progrès et de l'efficacité.",
                eval_framework: "Cadre de Travail",
                eval_framework_desc: "Nous implémentons une approche structurée pour évaluer plusieurs dimensions des initiatives d'apprentissage.",
                eval_metrics: "Métriques Clés",
                eval_metrics_desc: "Notre cadre capture la perception des utilisateurs, les résultats d'apprentissage et les changements de comportement.",
                eval_impact: "Impact sur l'Entreprise",
                eval_impact_desc: "Nous mesurons comment ces changements se traduisent en résultats tangibles pour l'organisation.",
                cta_title: "Prêt à créer votre propre expérience?",
                back_to_top: "Retour en Haut",
                contact_name: "Nom", contact_name_ph: "Jean Dupont",
                contact_email: "Email", contact_email_ph: "jean@email.com",
                contact_subject: "Sujet", contact_subject_ph: "Demande de projet",
                contact_message: "Message", contact_message_ph: "Parlez-nous de votre projet...",
                contact_submit: "Envoyer",
                contact_success: "Merci ! Votre message a été envoyé.",
                contact_error: "Une erreur s'est produite. Veuillez réessayer."
            }
        };

        function setLang(lang) {
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === lang);
            });
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.dataset.i18n;
                if (translations[lang] && translations[lang][key]) {
                    el.innerHTML = translations[lang][key];
                }
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.dataset.i18nPlaceholder;
                if (translations[lang] && translations[lang][key]) {
                    el.placeholder = translations[lang][key];
                }
            });
            document.documentElement.lang = lang;
            localStorage.setItem('carnaval-lang', lang);
        }

        // Aplica las rutas de imágenes configuradas en SITE_CONFIG.images
        function applyImages() {
            const balloonImg = document.getElementById('balloonImg');
            if (balloonImg && SITE_CONFIG.images.balloon) balloonImg.src = SITE_CONFIG.images.balloon;
            const finalBalloonImg = document.getElementById('finalBalloonImg');
            if (finalBalloonImg && SITE_CONFIG.images.balloonFinal) finalBalloonImg.src = SITE_CONFIG.images.balloonFinal;

            if (SITE_CONFIG.images.balloon) {
                document.querySelectorAll('.subpage-balloon-img').forEach(img => {
                    img.src = SITE_CONFIG.images.balloon;
                });
            }

            if (SITE_CONFIG.images.cloud) {
                document.querySelectorAll('.cloud').forEach(el => {
                    el.innerHTML = `<img src="${SITE_CONFIG.images.cloud}" alt="cloud">`;
                });
            }

            const collageImg = document.getElementById('questionsCollageImg');
            if (collageImg && SITE_CONFIG.images.questionsCollage) collageImg.src = SITE_CONFIG.images.questionsCollage;

            const finalSectionEl = document.getElementById('final');
            if (finalSectionEl && SITE_CONFIG.images.finalBackground) {
                finalSectionEl.style.backgroundImage = `linear-gradient(180deg, rgba(10,20,10,0.15) 0%, rgba(10,20,10,0.05) 40%, rgba(10,20,10,0.25) 100%), url('${SITE_CONFIG.images.finalBackground}')`;
                finalSectionEl.style.backgroundSize = 'cover';
                finalSectionEl.style.backgroundPosition = 'center';
            }
        }

        // Reemplaza los emojis por imágenes cuando hay una ruta configurada en SITE_CONFIG.icons
        function applyIcons() {
            document.querySelectorAll('[data-icon]').forEach(el => {
                const path = SITE_CONFIG.icons[el.dataset.icon];
                if (!path) return;
                // Los avatares (fotos de personas) llenan todo el círculo.
                // El ícono "Our Services" es el más grande (representa la marca).
                // El resto de íconos se muestra grande y transparente, sin caja de fondo.
                const isAvatar = el.classList.contains('person-circle');
                const isServicesMain = el.dataset.icon === 'servicesMain';
                let style;
                if (isAvatar) {
                    style = 'width:100%;height:100%;object-fit:cover;';
                } else if (isServicesMain) {
                    style = 'width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.25));';
                } else {
                    style = 'width:90%;height:90%;object-fit:contain;filter:drop-shadow(0 6px 12px rgba(0,0,0,0.2));';
                }
                el.innerHTML = `<img src="${path}" alt="${el.dataset.icon}" style="${style}">`;
            });
        }

        // Dibuja las tarjetas de la sección "Nuestros Trabajos" a partir de SITE_CONFIG.works
        function renderWorks() {
            const grid = document.getElementById('worksGrid');
            if (!grid) return;
            grid.innerHTML = SITE_CONFIG.works.map(w => `
                <div class="work-card">
                    <div class="work-thumb">${w.image ? `<img src="${w.image}" alt="${w.title}">` : (w.emoji || '🎨')}</div>
                    <div class="work-info">
                        <h3>${w.title}</h3>
                        <div class="work-category">${w.category || ''}</div>
                    </div>
                </div>
            `).join('');
        }

        // Envío del formulario de contacto
        function initContactForm() {
            const form = document.getElementById('contactForm');
            if (!form) return;
            const status = document.getElementById('formStatus');
            const btn = form.querySelector('.form-submit-btn');

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const lang = document.documentElement.lang || 'en';
                const t = translations[lang] || translations.en;
                const data = new FormData(form);

                if (SITE_CONFIG.contactFormAction) {
                    btn.disabled = true;
                    fetch(SITE_CONFIG.contactFormAction, {
                        method: 'POST',
                        body: data,
                        headers: { 'Accept': 'application/json' }
                    }).then(res => {
                        if (!res.ok) throw new Error('send failed');
                        status.textContent = t.contact_success;
                        status.className = 'form-status success';
                        form.reset();
                    }).catch(() => {
                        status.textContent = t.contact_error;
                        status.className = 'form-status error';
                    }).finally(() => { btn.disabled = false; });
                } else {
                    const subject = data.get('subject') || 'New contact form message';
                    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
                    window.location.href = `mailto:${SITE_CONFIG.contactFormEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                    status.textContent = t.contact_success;
                    status.className = 'form-status success';
                }
            });
        }

        function toggleMenu() {
            document.getElementById('fullscreenMenu').classList.toggle('active');
        }

        // Balloon parallax
        const balloon = document.getElementById('balloon');
        const finalBalloon = document.querySelector('.final-balloon');

        // Qué tanto se desplaza el globo hacia la derecha en el punto máximo del recorrido (en vw)
        const BALLOON_DRIFT_VW = 40;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const maxScroll = document.body.scrollHeight - window.innerHeight;
            const progress = Math.min(scrolled / (maxScroll * SITE_CONFIG.balloonScrollSpeed), 1);

            // Balloon descends as user scrolls
            const translateY = -40 + (progress * 80);
            const scale = 1 - (progress * 0.2);
            const rotate = Math.sin(scrolled * 0.001) * 3;
            // El globo parte centrado, se desplaza a la derecha a mitad de camino,
            // y vuelve al centro justo antes de "aterrizar" en la sección final.
            const driftX = Math.sin(progress * Math.PI) * BALLOON_DRIFT_VW;

            if (balloon) {
                balloon.style.transform = `translate(calc(-50% + ${driftX}vw), ${translateY}%) scale(${scale}) rotate(${rotate}deg)`;

                // Hide balloon near final section
                const finalSection = document.getElementById('final');
                const finalRect = finalSection.getBoundingClientRect();
                if (finalRect.top < window.innerHeight) {
                    balloon.style.opacity = Math.max(0, finalRect.top / window.innerHeight);
                } else {
                    balloon.style.opacity = 1;
                }
            }
        });

        // Intersection Observer for animations
        const observerOptions = { threshold: 0.2 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.question-item').forEach(el => observer.observe(el));

        // Progress dots
        const sections = ['hero', 'analyze', 'questions', 'design', 'implement', 'evaluate', 'final'];
        const dots = document.querySelectorAll('.progress-dot');

        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + window.innerHeight / 2;

            sections.forEach((sectionId, index) => {
                const section = document.getElementById(sectionId);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    const sectionTop = rect.top + window.scrollY;
                    const sectionBottom = sectionTop + rect.height;

                    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                        dots.forEach(d => d.classList.remove('active'));
                        if (dots[index]) dots[index].classList.add('active');
                    }
                }
            });
        });

        // Load saved language
        const savedLang = localStorage.getItem('carnaval-lang') || 'en';
        setLang(savedLang);
        applyImages();
        applyIcons();
        initContactForm();
        renderWorks();
