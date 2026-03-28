// Loader & Empty States Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            setTimeout(() => {
                loader.remove();
            }, 600);
        }, 800);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Audio Context (Optional WoW Features)
    const clickSound = new Audio('https://www.soundjay.com/buttons/sounds/button-16.mp3');
    const successSound = new Audio('https://www.soundjay.com/misc/sounds/magic-chime-01.mp3');
    clickSound.volume = 0.3;
    successSound.volume = 0.5;

    // Helper: Play Click Sound on all buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', () => {
            clickSound.currentTime = 0;
            clickSound.play().catch(e => console.log('Audio blocked by browser default policy until user interaction.'));
        });
    });

    // =========================================
    // 1. THEME TOGGLE (Null Checked)
    // =========================================
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeBtn) {
        if (localStorage.getItem('theme') === 'light') {
            body.classList.add('light-theme');
            body.classList.remove('dark-theme');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }

        themeBtn.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            body.classList.toggle('dark-theme');

            if (body.classList.contains('light-theme')) {
                localStorage.setItem('theme', 'light');
                themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
                if(document.getElementById('hero-particles')) initParticles('#0284c7'); 
            } else {
                localStorage.setItem('theme', 'dark');
                themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
                if(document.getElementById('hero-particles')) initParticles('#38bdf8'); 
            }
        });
    }

    // =========================================
    // 1.5. SCROLL PROGRESS BAR
    // =========================================
    const scrollBar = document.createElement('div');
    scrollBar.className = 'scroll-progress';
    document.body.prepend(scrollBar);

    window.addEventListener("scroll", () => {
        const scrollHeight = document.body.scrollHeight - window.innerHeight;
        if (scrollHeight > 0) {
            const scrolled = (window.scrollY / scrollHeight) * 100;
            document.body.style.setProperty("--scroll", scrolled + "%");
        }
    });

    // =========================================
    // 2. STICKY NAVBAR & SCROLL SPY (Null Checked)
    // =========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navLinksContainer = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');

    if (navbar && sections.length > 0 && navLinks.length > 0) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');

            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (current && link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        });
    }

    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', () => {
            navLinksContainer.classList.toggle('nav-active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('nav-active');
            });
        });
    }

    // =========================================
    // 3. ENTRANCE ANIMATIONS
    // =========================================
    const animateElements = document.querySelectorAll('.view-anim, .fade-in-up');
    if (animateElements.length > 0) {
        let staggerOffset = 0;
        let staggerTimer = null;

        const animateOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay = `${staggerOffset}s`;
                    entry.target.classList.add('visible');
                    staggerOffset += 0.15; // 150ms stagger
                    
                    clearTimeout(staggerTimer);
                    staggerTimer = setTimeout(() => { staggerOffset = 0; }, 300);
                    
                    observer.unobserve(entry.target); // Memory optimization
                }
            });
        }, { root: null, rootMargin: '0px', threshold: 0.15 });

        animateElements.forEach(el => animateOnScroll.observe(el));
    }

    // =========================================
    // 4. COUNTDOWN TIMER (Timezone Fixed & Cached DOM)
    // =========================================
    // ISO 8601 strictly formats timezone
    const targetDate = new Date("2026-11-10T10:00:00Z").getTime();
    
    // Cached DOM
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('mins');
    const secsEl = document.getElementById('secs');

    if (daysEl && hoursEl && minsEl && secsEl) {
        const updateCountdown = () => {
            const now = new Date().getTime();
            const diff = targetDate - now;

            if (diff > 0) {
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const secs = Math.floor((diff % (1000 * 60)) / 1000);

                daysEl.innerText = days.toString().padStart(2, '0');
                hoursEl.innerText = hours.toString().padStart(2, '0');
                minsEl.innerText = mins.toString().padStart(2, '0');
                secsEl.innerText = secs.toString().padStart(2, '0');
            } else {
                daysEl.innerText = "00";
                hoursEl.innerText = "00";
                minsEl.innerText = "00";
                secsEl.innerText = "00";
            }
        };
        setInterval(updateCountdown, 1000);
        updateCountdown();
    }

    // =========================================
    // 4.5. TOAST NOTIFICATION SYSTEM
    // =========================================
    function showToast(message) {
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.style.cssText = 'position:fixed;bottom:20px;left:20px;z-index:10000;display:flex;flex-direction:column;gap:15px;pointer-events:none;';
            document.body.appendChild(toastContainer);
        }
        
        const toast = document.createElement('div');
        toast.className = 'glass';
        toast.style.cssText = 'padding:15px 20px;border-left:4px solid var(--accent-purple);min-width:280px;background:rgba(20,20,30,0.9);box-shadow:0 10px 30px rgba(0,0,0,0.5);transform:translateX(-100%);transition:transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease;opacity:0;';
        
        toast.innerHTML = `
            <div style="display:flex;align-items:center;gap:10px;">
                <i class="fas fa-bolt accent-purple" style="font-size:1.2rem;"></i>
                <div>
                    <strong style="display:block;font-size:0.9rem;">Live Event</strong>
                    <span style="font-size:0.8rem;color:var(--text-secondary);">${message}</span>
                </div>
            </div>
        `;
        
        toastContainer.appendChild(toast);
        
        // Trigger animate in
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(0)';
            toast.style.opacity = '1';
        });

        // Trigger animate out
        setTimeout(() => {
            toast.style.transform = 'translateX(-100%)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 400);
        }, 4500);
    }

    // =========================================
    // 5. LIVE STATS DASHBOARD & RECENT USERS
    // =========================================
    const pCount = document.getElementById("participantsCount");
    const tCount = document.getElementById("teamsCount");
    const sCount = document.getElementById("submissionsCount");
    const recentUsersList = document.getElementById("recentUsers");

    function updateStats() {
        const users = JSON.parse(localStorage.getItem("hackathonUsers")) || [];
        
        // Dynamic formulation based on registration counts
        const participants = 15302 + users.length;
        const teams = Math.ceil(participants / 3);
        const submissions = Math.floor(participants / 2.3);

        if (pCount) pCount.innerText = participants.toLocaleString();
        if (tCount) tCount.innerText = teams.toLocaleString();
        if (sCount) sCount.innerText = submissions.toLocaleString();
    }
    updateStats();

    function updateRecentUsers() {
        const users = JSON.parse(localStorage.getItem("hackathonUsers")) || [];
        if (!recentUsersList) return;

        if (users.length === 0) {
            recentUsersList.innerHTML = '<li class="empty-state">No registrations yet.</li>';
            return;
        }

        // Show last 5
        const currentList = users.slice(-5).reverse()
            .map(user => `<li>${user.name} - ${user.role}</li>`)
            .join('');

        recentUsersList.innerHTML = currentList + `
            <li style="padding:0; background:transparent; border:none; box-shadow:none; text-align:center; display:flex; justify-content:center; align-items:center; opacity:0.6; margin-top:10px;">
                <span class="dot"></span><span class="dot"></span><span class="dot"></span>
                <span style="font-size:0.75rem; margin-left:8px;">Live feed...</span>
            </li>
        `;
    }
    updateRecentUsers();

    // BONUS: FAKE LIVE REGISTRATIONS
    const liveMessages = [
        "🚀 +12 users joined",
        "🔥 New team registered",
        "🏆 Submission uploaded",
        "⚡ 5 new participants"
    ];
    const fakeNames = ["Alex Chen", "Sarah Jenkins", "Michael O.", "Priya Patel", "David Kim", "Jordan L.", "Emma W."];
    const fakeRoles = ["dev", "design", "data", "dev", "other", "data", "design"];
    
    // Simulate live registrations every 10 seconds
    setInterval(() => {
        if (Math.random() > 0.6) { // 40% chance to fire
            const randomIdx = Math.floor(Math.random() * fakeNames.length);
            const user = { name: fakeNames[randomIdx], role: fakeRoles[randomIdx] };
            let users = JSON.parse(localStorage.getItem("hackathonUsers")) || [];
            if (users.length >= 100) users.shift(); 
            users.push(user);
            localStorage.setItem("hackathonUsers", JSON.stringify(users));
            updateStats();
            updateRecentUsers();
            
            // Random toast event illusion based on explicit user array
            // Further reduced toast frequency to avoid visual noise
            if (Math.random() > 0.5) {
                const msg = liveMessages[Math.floor(Math.random() * liveMessages.length)];
                showToast(msg);
            }
        }
    }, 10000);

    // =========================================
    // 6. TRUE RANDOMIZER SHUFFLE
    // =========================================
    function shuffleArray(arr) {
        const arrCopy = [...arr];
        for (let i = arrCopy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arrCopy[i], arrCopy[j]] = [arrCopy[j], arrCopy[i]];
        }
        return arrCopy;
    }

    // =========================================
    // 7. TRACKS: FLIP CARDS & AI IDEAS
    // =========================================
    const trackCards = document.querySelectorAll('.track-card');
    const aiIdeas = {
        GenAI: [
            "AI that generates startup ideas from trends",
            "Text-to-video storytelling engine",
            "AI meme generator based on current news"
        ],
        HealthTech: [
            "AI mental health chatbot with emotion detection",
            "Smart symptom checker using voice tone"
        ],
        FinTech: [
            "AI stock prediction using sentiment analysis",
            "Fraud detection using behavioral patterns"
        ],
        EduTech: [
            "AI tutor that adapts to student mood",
            "Auto-generated quizzes from PDFs"
        ]
    };

    if (trackCards.length > 0) {
        trackCards.forEach(card => {
            card.addEventListener('click', function (e) {
                if (e.target.closest('.btn-ai')) return;
                this.classList.toggle('flipped');
            });

            const btn = card.querySelector('.btn-ai');
            const ideaText = card.querySelector('.idea-text');
            const trackName = card.getAttribute('data-track');

            if (btn && ideaText && trackName) {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    ideaText.style.opacity = 0;
                    
                    setTimeout(() => {
                        ideaText.innerText = "Thinking...";
                        ideaText.style.opacity = 1;

                        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
                        btn.disabled = true;

                        setTimeout(() => {
                            const list = aiIdeas[trackName];
                            const random = list[Math.floor(Math.random() * list.length)];
                            ideaText.innerText = random;
                            btn.innerHTML = 'Regenerate Idea <i class="fas fa-wand-magic-sparkles"></i>';
                            btn.disabled = false;
                        }, 1200);
                    }, 200);
                });
            }
        });
    }

    // =========================================
    // 8. SIMULATED REAL-TIME LEADERBOARD
    // =========================================
    // Emulates a database fetch
    const leaderboardData = [
        { name: "Team Alpha (GenAI)", score: 98 },
        { name: "Code Ninjas (HealthTech)", score: 95 },
        { name: "Hack Wizards (FinTech)", score: 92 },
        { name: "Quantum Devs (EduTech)", score: 89 },
        { name: "Byte Mechanics", score: 87 }
    ];

    function loadLeaderboard() {
        const container = document.getElementById("leaderboard");
        if (!container) return;
        
        if (leaderboardData.length === 0) {
            container.innerHTML = '<li class="empty-state">No teams yet. Be the first!</li>';
            return;
        }

        // Simulating Loading state
        container.innerHTML = '<li><i class="fas fa-spinner fa-spin"></i> Fetching live scores...</li>';

        const renderLeaderboard = () => {
            leaderboardData.sort((a, b) => b.score - a.score);
            container.innerHTML = leaderboardData.map((team, index) =>
                `<li><span>#${index + 1} ${team.name}</span> <span class="team-score">${team.score} PTS</span></li>`
            ).join('');
        };

        setTimeout(() => {
            renderLeaderboard();
            // BONUS: Animate Leaderboard Updates Live
            setInterval(() => {
                const randomTeam = Math.floor(Math.random() * leaderboardData.length);
                const scoreBump = Math.floor(Math.random() * 3) + 1; // Subtle bump
                leaderboardData[randomTeam].score += scoreBump;
                renderLeaderboard();
            }, 12000); // Slower updates
        }, 1200);
    }
    loadLeaderboard();

    // =========================================
    // 9. FAQ ACCORDION (Null Checked)
    // =========================================
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const questionBtn = item.querySelector('.faq-question');
            if (questionBtn) {
                questionBtn.addEventListener('click', () => {
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item) otherItem.classList.remove('active');
                    });
                    item.classList.toggle('active');
                });
            }
        });
    }

    // =========================================
    // 10. REGISTRATION, VALIDATION & CONFETTI
    // =========================================
    const form = document.getElementById('registration-form');
    const successMsg = document.getElementById('form-success');

    if (form && successMsg) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('reg-name');
            const emailInput = document.getElementById('reg-email');
            const roleInput = document.getElementById('reg-role');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const role = roleInput.value;

            // Strict Validation
            if (!name || !email || !role) {
                alert("Please fill all fields!");
                return;
            }

            // Email Regex Validation
            const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            if (!valid) {
                alert("Please enter a strictly valid email address.");
                return;
            }

            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Submitting...';
                submitBtn.disabled = true;
            }

            setTimeout(() => {
                const user = { name, email, role, time: new Date().toLocaleString() };

                let users = JSON.parse(localStorage.getItem("hackathonUsers")) || [];
                // Prevent LocalStorage Overflow Risk
                if (users.length >= 100) users.shift(); 
                
                users.push(user);
                localStorage.setItem("hackathonUsers", JSON.stringify(users));

                // Form Transition
                form.style.display = 'none';
                
                // Personalized Success Message UX
                successMsg.innerHTML = `
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: #34d399; margin-bottom: 1rem;"></i>
                    <h3>Welcome ${name}, you're officially registered! 🎉</h3>
                    <p>Check your email inbox for your role setup instructions.</p>
                `;
                successMsg.classList.remove('hidden');
                
                // Auto Scroll to Success Msg
                successMsg.scrollIntoView({ behavior: "smooth", block: "center" });

                // Success Actions
                successSound.currentTime = 0;
                successSound.play().catch(e => console.log('Audio disabled without interaction'));
                fireConfetti();
                updateStats();
                updateRecentUsers();
            }, 1000);
        });
    }

    function fireConfetti() {
        if (typeof confetti !== 'undefined') {
            const count = 200;
            const defaults = { origin: { y: 0.7 } };
            function fire(particleRatio, opts) {
                confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * particleRatio) }));
            }
            fire(0.25, { spread: 26, startVelocity: 55 });
            fire(0.2, { spread: 60 });
            fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
            fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
            fire(0.1, { spread: 120, startVelocity: 45 });
        }
    }

    // =========================================
    // 11. SMART AI CHATBOT (With Typewriter Effect)
    // =========================================
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatWindow = document.getElementById('chatbot-window');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatBody = document.getElementById('chat-body');

    if (chatToggle && chatWindow && chatClose && chatInput && chatSend && chatBody) {
        const toggleChat = () => {
            chatWindow.classList.toggle('hidden');
            if (!chatWindow.classList.contains('hidden')) chatInput.focus();
        };

        chatToggle.addEventListener('click', toggleChat);
        chatClose.addEventListener('click', toggleChat);

        function getSmartReply(input) {
            let msg = input.toLowerCase();

            if (msg.includes("prize")) {
                return "🏆 Grand prize is $15,000 + exclusive perks!";
            }
            if (msg.includes("team")) {
                return "You can form teams during our pre-event session!";
            }
            if (msg.includes("cost")) {
                return "It's completely free to join 🚀";
            }

            return "Hmm interesting... try asking about tracks or prizes!";
        }

        function typeWriterEffect(element, text, speed = 25) {
            element.innerHTML = '<p></p>';
            const p = element.querySelector('p');
            let i = 0;
            const timer = setInterval(() => {
                if (i < text.length) {
                    p.innerHTML += text.charAt(i);
                    chatBody.scrollTop = chatBody.scrollHeight;
                    i++;
                } else {
                    clearInterval(timer);
                }
            }, speed);
        }

        const sendMessage = () => {
            const text = chatInput.value.trim();
            if (text === '') return;

            const userMsg = document.createElement('div');
            userMsg.className = 'chat-msg user';
            userMsg.innerHTML = `<p>${text}</p>`;
            chatBody.appendChild(userMsg);

            chatInput.value = '';
            chatBody.scrollTop = chatBody.scrollHeight;

            setTimeout(() => {
                const botMsg = document.createElement('div');
                botMsg.className = 'chat-msg bot typing';
                botMsg.innerHTML = `<p><span class="dot"></span><span class="dot"></span><span class="dot"></span></p>`;
                chatBody.appendChild(botMsg);
                chatBody.scrollTop = chatBody.scrollHeight;

                setTimeout(() => {
                    botMsg.classList.remove('typing');
                    // Initiate Letter by Letter
                    typeWriterEffect(botMsg, getSmartReply(text));
                }, 1000);
            }, 500);
        };

        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    // =========================================
    // 12. PARTICLES BACKGROUND (Optimized)
    // =========================================
    const canvas = document.getElementById('hero-particles');
    // Null check for canvas
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray;
        let particleColor = body.classList.contains('light-theme') ? '#0284c7' : '#38bdf8';
        let animationFrameId;

        function initParticles(color) {
            if (color) particleColor = color;
            canvas.width = window.innerWidth;
            
            const homeSection = document.getElementById('home');
            canvas.height = homeSection ? homeSection.offsetHeight : window.innerHeight;

            particlesArray = [];
            // Optimization: heavily reduced particle density 
            let numberOfParticles = (canvas.width * canvas.height) / 15000;
            if (numberOfParticles > 120) numberOfParticles = 120; // Hard cap for performance

            for (let i = 0; i < numberOfParticles; i++) {
                const size = (Math.random() * 2) + 1;
                const x = Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2;
                const y = Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2;
                const directionX = (Math.random() * 1) - 0.5;
                const directionY = (Math.random() * 1) - 0.5;
                particlesArray.push(new Particle(x, y, directionX, directionY, size, particleColor));
            }
        }

        let mouse = { x: null, y: null, radius: 100 };
        window.addEventListener('mousemove', function (event) {
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.x - rect.left;
            mouse.y = event.y - rect.top;
        });
        window.addEventListener('mouseout', function () { mouse.x = undefined; mouse.y = undefined; });

        class Particle {
            constructor(x, y, dx, dy, size, color) {
                this.x = x; this.y = y; this.dx = dx; this.dy = dy; this.size = size; this.color = color;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
            update() {
                if (this.x > canvas.width || this.x < 0) this.dx = -this.dx;
                if (this.y > canvas.height || this.y < 0) this.dy = -this.dy;

                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius + this.size) {
                    if (mouse.x < this.x && this.x < canvas.width - this.size * 10) this.x += 2;
                    if (mouse.x > this.x && this.x > this.size * 10) this.x -= 2;
                    if (mouse.y < this.y && this.y < canvas.height - this.size * 10) this.y += 2;
                    if (mouse.y > this.y && this.y > this.size * 10) this.y -= 2;
                } else {
                    this.x += this.dx;
                    this.y += this.dy;
                }
                this.draw();
            }
        }

        function animateParticles() {
            animationFrameId = requestAnimationFrame(animateParticles);
            ctx.clearRect(0, 0, innerWidth, innerHeight);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            connectParticles();
        }

        function connectParticles() {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let dx = particlesArray[a].x - particlesArray[b].x;
                    let dy = particlesArray[a].y - particlesArray[b].y;
                    let distance = (dx * dx) + (dy * dy);

                    // Optimization: limit the hard nested loops bounds
                    if (distance < 10000) {
                        opacityValue = 1 - (distance / 10000);
                        let colorBase = body.classList.contains('light-theme') ? '2,132,199' : '56,189,248';
                        ctx.strokeStyle = `rgba(${colorBase},${opacityValue})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        let resizeTimeout;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                canvas.width = innerWidth;
                const homeSection = document.getElementById('home');
                if(homeSection) canvas.height = homeSection.offsetHeight;
                initParticles();
            }, 200);
        });

        initParticles();
        animateParticles();
    }
});
