document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Loader ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 800);

    // --- 2. Sticky Header & Active Nav ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu li a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-hover)';
        } else {
            header.style.boxShadow = 'var(--shadow)';
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- 3. Mobile Menu Toggle ---
    // const hamburgerBtn = document.getElementById('hamburger-btn');
    // const navMenu = document.querySelector('.nav-menu');

    // hamburgerBtn.addEventListener('click', () => {
    //     navMenu.classList.toggle('active');
    //     const icon = hamburgerBtn.querySelector('i');
    //     if (navMenu.classList.contains('active')) {
    //         icon.classList.remove('fa-bars');
    //         icon.classList.add('fa-times');
    //     } else {
    //         icon.classList.remove('fa-times');
    //         icon.classList.add('fa-bars');
    //     }
    // });

    // navLinks.forEach(link => {
    //     link.addEventListener('click', () => {
    //         navMenu.classList.remove('active');
    //         hamburgerBtn.querySelector('i').classList.remove('fa-times');
    //         hamburgerBtn.querySelector('i').classList.add('fa-bars');
    //     });
    // });

    // --- 4. Dark Mode Toggle ---
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;
    const themeIcon = themeBtn.querySelector('i');
    
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });

    // --- 5. Scroll Animations ---
    const fadeElements = document.querySelectorAll('.fade-in');
    const appearOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('stat-item')) {
                const counter = entry.target.querySelector('.counter');
                const target = +counter.getAttribute('data-target');
                animateCounter(counter, target);
            }
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(el => appearOnScroll.observe(el));

    // --- 6. Number Counter ---
    function animateCounter(counter, target) {
        let current = 0;
        const increment = target / 50; 
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.ceil(current) + (target > 1000 ? '+' : '');
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = target + (target > 1000 ? '+' : '');
            }
        };
        updateCounter();
    }

    // --- 7. Portfolio Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');

            cards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // --- 8. Countdown Timer ---
    const countDownDate = new Date("Jan 28, 2026 09:00:00").getTime();

    const x = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if(distance < 0) {
            clearInterval(x);
            document.getElementById("countdown").innerHTML = "<div class='time-box'><span>Started</span></div>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    }, 1000);

    // --- 9. FAQ Accordion ---
    const accordions = document.querySelectorAll('.accordion-item');
    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            accordions.forEach(item => {
                if (item !== acc) item.classList.remove('active');
            });
            acc.classList.toggle('active');
        });
    });

    // --- 10. Universal Message Modal Logic ---
    const msgModal = document.getElementById('messageModal');
    const closeMsgBtns = document.querySelectorAll('.close-message, .close-message-btn');

    // Global function to trigger messages instead of browser alerts
    window.showMessage = function(title, text, iconClass = 'fa-info-circle') {
        document.getElementById('msgTitle').innerText = title;
        document.getElementById('msgText').innerText = text;
        const icon = document.getElementById('msgIcon');
        icon.className = `fas ${iconClass}`;
        msgModal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    closeMsgBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            msgModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    });

    // Handle clicks outside either modal
    window.addEventListener('click', (e) => {
        const schemeModal = document.getElementById('schemeModal');
        if (e.target === msgModal) {
            msgModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
        if (e.target === schemeModal) {
            schemeModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });

    // Fix for "Register Now" button
    const registerBtn = document.getElementById('registerBtn');
    if(registerBtn) {
        registerBtn.addEventListener('click', () => {
            showMessage('Registration Upcoming', 'The online registration portal for the National Games 2026 will officially open on August 15, 2025. Please stay tuned!', 'fa-calendar-check');
        });
    }

    // Fix for "View Complete Tally" button
    const viewTallyBtn = document.getElementById('viewTallyBtn');
    if(viewTallyBtn) {
        viewTallyBtn.addEventListener('click', () => {
            showMessage('Complete Tally', 'Redirecting you to the official Asian Games 2023 historical archive for the detailed medal breakdown...', 'fa-trophy');
        });
    }

    // Fix for Scheme Apply Button (previously used inline alert)
    const applySchemeBtn = document.getElementById('applySchemeBtn');
    if(applySchemeBtn) {
        applySchemeBtn.addEventListener('click', () => {
            document.getElementById('schemeModal').classList.remove('show'); // Hide under-modal
            setTimeout(() => {
                showMessage('Redirecting', 'Redirecting to the official application portal. Make sure you have your Aadhar Card and athlete registration ID ready.', 'fa-external-link-alt');
            }, 300);
        });
    }

    // --- 11. Scheme Modals ---
    const schemeModal = document.getElementById('schemeModal');
    const closeSchemeBtn = document.querySelector('.close-modal');
    const viewBtns = document.querySelectorAll('.view-scheme');
    
    const schemeData = {
        'khelo-india': {
            title: 'Khelo India Programme',
            category: 'Grassroots',
            desc: 'The Khelo India programme has been introduced to revive the sports culture in India at the grass-root level by building a strong framework for all sports played in our country and establish India as a great sporting nation.',
            objectives: ['Play field development', 'Community coaching development', 'State Level Khelo India Centres', 'Annual Sports Competitions']
        },
        'tops': {
            title: 'Target Olympic Podium Scheme (TOPS)',
            category: 'Elite Athletes',
            desc: 'Formulated in 2014, TOPS aims to identify, groom, and prepare potential medal prospects for the Olympic and Paralympic Games. Selected athletes receive customized training and financial assistance.',
            objectives: ['Out-of-pocket allowance of ₹50,000/month', 'World-class coaching and training camps', 'Sports science and medical support', 'International competition exposure']
        },
        'fit-india': {
            title: 'Fit India Movement',
            category: 'Grassroots',
            desc: 'Launched by the Hon\'ble Prime Minister, Fit India is a nation-wide movement to encourage people to remain healthy and fit by including physical activities and sports in their daily lives.',
            objectives: ['Promote fitness as easy, fun and free', 'Encourage indigenous sports', 'Make fitness reaching every school, college and village']
        },
        'usis': {
            title: 'Urban Sports Infrastructure Scheme',
            category: 'Infrastructure',
            desc: 'Focused on creating modern sporting infrastructure in urban and semi-urban areas to provide standard facilities for budding athletes.',
            objectives: ['Laying of synthetic athletic tracks', 'Construction of multi-purpose indoor halls', 'Development of hockey astroturfs']
        }
    };

    viewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-id');
            const data = schemeData[id];
            
            if(data) {
                document.getElementById('modalTitle').innerText = data.title;
                document.getElementById('modalCategory').innerText = data.category;
                document.getElementById('modalDesc').innerText = data.desc;
                
                const list = document.getElementById('modalList');
                list.innerHTML = '';
                data.objectives.forEach(obj => {
                    const li = document.createElement('li');
                    li.innerText = obj;
                    list.appendChild(li);
                });

                schemeModal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    closeSchemeBtn.addEventListener('click', () => {
        schemeModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });


    // --- 12. Form Validation ---
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        const nameErr = document.getElementById('nameError');
        const emailErr = document.getElementById('emailError');
        const subErr = document.getElementById('subjectError');
        const msgErr = document.getElementById('messageError');
        
        [nameErr, emailErr, subErr, msgErr].forEach(err => err.style.display = 'none');
        [name, email, subject, message].forEach(el => el.style.borderColor = 'var(--border-color)');

        if(name.value.trim() === '') {
            nameErr.style.display = 'block';
            name.style.borderColor = '#ff3333';
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email.value.trim())) {
            emailErr.style.display = 'block';
            email.style.borderColor = '#ff3333';
            isValid = false;
        }

        if(subject.value === '') {
            subErr.style.display = 'block';
            subject.style.borderColor = '#ff3333';
            isValid = false;
        }

        if(message.value.trim() === '') {
            msgErr.style.display = 'block';
            message.style.borderColor = '#ff3333';
            isValid = false;
        }

        if(isValid) {
            const btn = form.querySelector('button');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            setTimeout(() => {
                form.reset();
                btn.innerHTML = 'Submit Inquiry';
                btn.disabled = false;
                document.getElementById('formSuccess').style.display = 'block';
                
                setTimeout(() => {
                    document.getElementById('formSuccess').style.display = 'none';
                }, 5000);
            }, 1500);
        }
    });

    // --- 13. Scroll To Top Button ---
    const scrollBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});