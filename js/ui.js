// UI Controller for Realistic GTA Portfolio (Dual Map Selection, Modals, Minimap, Phone, Recruiter Mode)
import { PORTFOLIO_DATA } from './portfolioData.js';
import { soundSystem } from './audio.js';

export class UIManager {
    constructor(game) {
        this.game = game;
        this.modalActive = false;
        this.currentModal = null;
        this.phoneOpen = false;
        this.recruiterMode = false;
        this.selectedMap = 'gamedev'; // 'gamedev' | 'fullstack'
        this.selectedGender = 'male'; // 'male' | 'female'
        this.completedQuests = new Set();
        this.totalXP = 0;
        this.maxXP = 1200;

        this.initDOM();
        this.bindEvents();
    }

    initDOM() {
        this.hudEl = document.getElementById('game-hud');
        this.minimapCanvas = document.getElementById('minimap-canvas');
        this.minimapCtx = this.minimapCanvas ? this.minimapCanvas.getContext('2d') : null;
        this.promptEl = document.getElementById('interaction-prompt');
        this.promptText = document.getElementById('prompt-text');
        this.promptKey = document.getElementById('prompt-key');
        this.xpFillEl = document.getElementById('xp-bar-fill');
        this.xpTextEl = document.getElementById('xp-text');
        this.respectLevelEl = document.getElementById('respect-level');
        this.mapNameBadgeEl = document.getElementById('map-name-badge');
        this.radioNameEl = document.getElementById('radio-station-name');
        this.speedometerEl = document.getElementById('speedometer');
        this.speedValEl = document.getElementById('speed-value');
        this.phoneModalEl = document.getElementById('phone-modal');
        this.detailModalEl = document.getElementById('detail-modal');
        this.modalBodyEl = document.getElementById('modal-body');
        this.modalTitleEl = document.getElementById('modal-title');
        this.modalBadgeEl = document.getElementById('modal-badge');
        this.missionPassedBanner = document.getElementById('mission-passed-banner');
        this.recruiterViewEl = document.getElementById('recruiter-view');
    }

    bindEvents() {
        // Map Selection Cards
        const cardMap1 = document.getElementById('card-map-gamedev');
        const cardMap2 = document.getElementById('card-map-fullstack');

        if (cardMap1) {
            cardMap1.addEventListener('click', () => {
                this.selectMap('gamedev');
                soundSystem.playInteract();
            });
        }
        if (cardMap2) {
            cardMap2.addEventListener('click', () => {
                this.selectMap('fullstack');
                soundSystem.playInteract();
            });
        }

        // Gender Explorer Toggles
        const btnGenderMale = document.getElementById('btn-gender-male');
        const btnGenderFemale = document.getElementById('btn-gender-female');

        if (btnGenderMale) {
            btnGenderMale.addEventListener('click', () => {
                this.selectGender('male');
                soundSystem.playInteract();
            });
        }
        if (btnGenderFemale) {
            btnGenderFemale.addEventListener('click', () => {
                this.selectGender('female');
                soundSystem.playInteract();
            });
        }

        // Launch Game CTA
        const btnLaunch = document.getElementById('btn-launch-game');
        if (btnLaunch) {
            btnLaunch.addEventListener('click', () => {
                this.launchGame();
            });
        }

        // In-game Map Transit Switcher
        const btnTransit = document.getElementById('btn-transit-map');
        if (btnTransit) {
            btnTransit.addEventListener('click', () => {
                this.switchMap(this.selectedMap === 'gamedev' ? 'fullstack' : 'gamedev');
            });
        }

        // Close Detail Modal
        const btnCloseModal = document.getElementById('btn-close-modal');
        if (btnCloseModal) {
            btnCloseModal.addEventListener('click', () => this.closeDetailModal());
        }

        // Phone Button & Close
        const btnTogglePhone = document.getElementById('btn-toggle-phone');
        if (btnTogglePhone) {
            btnTogglePhone.addEventListener('click', () => this.togglePhone());
        }
        const btnClosePhone = document.getElementById('btn-close-phone');
        if (btnClosePhone) {
            btnClosePhone.addEventListener('click', () => this.togglePhone(false));
        }

        // Recruiter View Toggle
        const btnToggleRecruiter = document.getElementById('btn-toggle-recruiter');
        if (btnToggleRecruiter) {
            btnToggleRecruiter.addEventListener('click', () => this.toggleRecruiterView());
        }
        const btnCloseRecruiter = document.getElementById('btn-close-recruiter');
        if (btnCloseRecruiter) {
            btnCloseRecruiter.addEventListener('click', () => this.toggleRecruiterView(false));
        }

        // Radio Widget
        const radioWidget = document.getElementById('radio-widget');
        if (radioWidget) {
            radioWidget.addEventListener('click', () => {
                const newStation = soundSystem.nextRadioStation();
                if (this.radioNameEl) this.radioNameEl.textContent = newStation;
            });
        }

        // Audio Mute
        const btnMute = document.getElementById('btn-mute-sound');
        if (btnMute) {
            btnMute.addEventListener('click', () => {
                const isMuted = soundSystem.toggleMute();
                btnMute.textContent = isMuted ? "🔇 Unmute" : "🔊 Audio ON";
            });
        }

        this.setupTouchControls();
    }

    selectMap(mapType) {
        this.selectedMap = mapType;
        const card1 = document.getElementById('card-map-gamedev');
        const card2 = document.getElementById('card-map-fullstack');

        if (card1 && card2) {
            if (mapType === 'gamedev') {
                card1.classList.add('selected');
                card2.classList.remove('selected');
            } else {
                card2.classList.add('selected');
                card1.classList.remove('selected');
            }
        }
    }

    selectGender(gender) {
        this.selectedGender = gender;
        const btnMale = document.getElementById('btn-gender-male');
        const btnFemale = document.getElementById('btn-gender-female');

        if (btnMale && btnFemale) {
            if (gender === 'male') {
                btnMale.classList.add('active');
                btnFemale.classList.remove('active');
            } else {
                btnFemale.classList.add('active');
                btnMale.classList.remove('active');
            }
        }
        this.game.character.setGender(gender);
    }

    launchGame() {
        soundSystem.init();
        soundSystem.playMissionPassed();
        soundSystem.startBGM();

        this.game.setWorldMap(this.selectedMap);
        this.updateMapBadge();

        const introScreen = document.getElementById('map-select-screen');
        if (introScreen) {
            introScreen.classList.add('fade-out');
            setTimeout(() => {
                introScreen.style.display = 'none';
            }, 500);
        }

        if (this.hudEl) this.hudEl.style.display = 'flex';
        this.game.start();

        const welcomeText = this.selectedMap === 'gamedev'
            ? "WELCOME TO GAME DEVELOPMENT METROPOLIS! Explore Unity 3D Haunted House & C# Labs."
            : "WELCOME TO FULL-STACK COASTLINE! Explore GameHub Social App & MERN Tech Labs.";
        this.showNotification("GTA CITY TRANSIT", welcomeText);
    }

    switchMap(newMapType) {
        soundSystem.playMissionPassed();
        this.selectedMap = newMapType;
        this.game.setWorldMap(newMapType);
        this.updateMapBadge();

        const switchText = newMapType === 'gamedev'
            ? "TRANSIT TO: GAME DEV METROPOLIS (Unity 3D & C#)"
            : "TRANSIT TO: FULL-STACK COASTLINE (MERN & APIs)";
        this.showNotification("HIGHWAY TRANSIT COMPLETE", switchText);

        const btnTransit = document.getElementById('btn-transit-map');
        if (btnTransit) {
            btnTransit.innerHTML = newMapType === 'gamedev'
                ? "🌐 <span>SWITCH TO FULL-STACK MAP</span>"
                : "🎮 <span>SWITCH TO GAME DEV MAP</span>";
        }
    }

    updateMapBadge() {
        if (this.mapNameBadgeEl) {
            this.mapNameBadgeEl.textContent = this.selectedMap === 'gamedev' ? "MAP 1: GAME DEV METROPOLIS" : "MAP 2: FULL-STACK COASTLINE";
        }
    }

    setupTouchControls() {
        const joyContainer = document.getElementById('virtual-joystick');
        const joyStick = document.getElementById('joystick-knob');
        if (!joyContainer || !joyStick) return;

        let touchId = null;
        let startX = 0;
        let startY = 0;
        const maxRadius = 45;

        const handleStart = (e) => {
            const touch = e.changedTouches[0];
            touchId = touch.identifier;
            const rect = joyContainer.getBoundingClientRect();
            startX = rect.left + rect.width / 2;
            startY = rect.top + rect.height / 2;
            handleMove(e);
        };

        const handleMove = (e) => {
            if (touchId === null) return;
            for (let i = 0; i < e.changedTouches.length; i++) {
                const touch = e.changedTouches[i];
                if (touch.identifier === touchId) {
                    let dx = touch.clientX - startX;
                    let dy = touch.clientY - startY;
                    const dist = Math.hypot(dx, dy);

                    if (dist > maxRadius) {
                        dx = (dx / dist) * maxRadius;
                        dy = (dy / dist) * maxRadius;
                    }

                    joyStick.style.transform = `translate(${dx}px, ${dy}px)`;
                    this.game.input.joystickX = dx / maxRadius;
                    this.game.input.joystickY = dy / maxRadius;
                    break;
                }
            }
        };

        const handleEnd = (e) => {
            for (let i = 0; i < e.changedTouches.length; i++) {
                if (e.changedTouches[i].identifier === touchId) {
                    touchId = null;
                    joyStick.style.transform = `translate(0px, 0px)`;
                    this.game.input.joystickX = 0;
                    this.game.input.joystickY = 0;
                    break;
                }
            }
        };

        joyContainer.addEventListener('touchstart', handleStart, { passive: false });
        window.addEventListener('touchmove', handleMove, { passive: false });
        window.addEventListener('touchend', handleEnd, { passive: false });
        window.addEventListener('touchcancel', handleEnd, { passive: false });

        const btnActionE = document.getElementById('mobile-btn-action');
        const btnActionF = document.getElementById('mobile-btn-drive');
        const btnActionSprint = document.getElementById('mobile-btn-sprint');

        if (btnActionE) {
            btnActionE.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.game.handleInteraction();
            });
        }
        if (btnActionF) {
            btnActionF.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.game.handleVehicleToggle();
            });
        }
        if (btnActionSprint) {
            btnActionSprint.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.game.input.sprint = true;
            });
            btnActionSprint.addEventListener('touchend', () => {
                this.game.input.sprint = false;
            });
        }
    }

    showPrompt(text, key = "E") {
        if (!this.promptEl) return;
        this.promptEl.style.display = 'flex';
        this.promptText.textContent = text;
        this.promptKey.textContent = key;
    }

    hidePrompt() {
        if (!this.promptEl) return;
        this.promptEl.style.display = 'none';
    }

    updateMinimap(player, world) {
        if (!this.minimapCtx) return;
        const ctx = this.minimapCtx;
        const w = this.minimapCanvas.width;
        const h = this.minimapCanvas.height;

        ctx.clearRect(0, 0, w, h);

        const scaleX = w / world.width;
        const scaleY = h / world.height;

        // Ground
        ctx.fillStyle = world.mapType === 'gamedev' ? "#1e3a1e" : "#1e293b";
        ctx.fillRect(0, 0, w, h);

        // Roads
        ctx.fillStyle = "#475569";
        ctx.fillRect(0, 700 * scaleY, w, 140 * scaleY);
        ctx.fillRect(0, 1400 * scaleY, w, 140 * scaleY);
        ctx.fillRect(400 * scaleX, 0, 140 * scaleX, h);
        ctx.fillRect(1130 * scaleX, 0, 140 * scaleX, h);
        ctx.fillRect(1870 * scaleX, 0, 140 * scaleX, h);

        // Buildings
        ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
        for (const obs of world.obstacles) {
            ctx.fillRect(obs.x * scaleX, obs.y * scaleY, obs.w * scaleX, obs.h * scaleY);
        }

        // Landmark Blips
        for (const lm of world.landmarks) {
            const isCompleted = this.completedQuests.has("quest-" + lm.id);
            ctx.fillStyle = isCompleted ? "#22c55e" : lm.color;
            ctx.beginPath();
            ctx.arc(lm.x * scaleX, lm.y * scaleY, 5, 0, Math.PI * 2);
            ctx.fill();
        }

        // Vehicle Blips
        ctx.fillStyle = "#eab308";
        for (const v of world.vehicles) {
            ctx.fillRect(v.x * scaleX - 2, v.y * scaleY - 2, 4, 4);
        }

        // Player Pointer
        const px = player.x * scaleX;
        const py = player.y * scaleY;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(player.angle + Math.PI / 2);

        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.moveTo(0, -7);
        ctx.lineTo(5, 6);
        ctx.lineTo(0, 3);
        ctx.lineTo(-5, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    addXP(questId, xpAmount) {
        if (this.completedQuests.has(questId)) return;
        this.completedQuests.add(questId);
        this.totalXP += xpAmount;

        const ratio = Math.min(this.totalXP / this.maxXP, 1);
        if (this.xpFillEl) this.xpFillEl.style.width = `${ratio * 100}%`;
        if (this.xpTextEl) this.xpTextEl.textContent = `${this.totalXP} / ${this.maxXP} REP`;

        const level = Math.floor(this.totalXP / 300) + 1;
        if (this.respectLevelEl) this.respectLevelEl.textContent = `LVL ${level}`;

        const questList = [...PORTFOLIO_DATA.quests.gamedev, ...PORTFOLIO_DATA.quests.fullstack];
        const quest = questList.find(q => q.id === questId);
        if (quest) {
            this.showMissionPassed(quest.title, `+${xpAmount} REPUTATION GAINED!`);
        }
    }

    showMissionPassed(title, sub) {
        soundSystem.playMissionPassed();
        if (!this.missionPassedBanner) return;

        const titleEl = document.getElementById('banner-mission-title');
        const subEl = document.getElementById('banner-mission-sub');
        if (titleEl) titleEl.textContent = title;
        if (subEl) subEl.textContent = sub;

        this.missionPassedBanner.classList.add('show');
        setTimeout(() => {
            this.missionPassedBanner.classList.remove('show');
        }, 3000);
    }

    showNotification(title, message) {
        const notif = document.getElementById('hud-notification');
        if (!notif) return;
        const titleEl = document.getElementById('notif-title');
        const msgEl = document.getElementById('notif-message');
        if (titleEl) titleEl.textContent = title;
        if (msgEl) msgEl.textContent = message;

        notif.classList.add('active');
        setTimeout(() => {
            notif.classList.remove('active');
        }, 4000);
    }

    openLandmarkModal(landmark) {
        soundSystem.playInteract();
        this.modalActive = true;
        this.currentModal = landmark.id;

        this.addXP("quest-" + landmark.id, 150);

        if (this.modalTitleEl) this.modalTitleEl.textContent = landmark.title;
        if (this.modalBadgeEl) {
            this.modalBadgeEl.textContent = landmark.tagline;
            this.modalBadgeEl.style.backgroundColor = landmark.color;
        }

        let html = '';
        if (landmark.id === 'gd-hq' || landmark.id === 'fs-hq') {
            html = this.renderHQModal(landmark.id);
        } else if (landmark.id === 'haunted') {
            html = this.renderHauntedHouseModal();
        } else if (landmark.id === 'gamehub') {
            html = this.renderGameHubModal();
        } else if (landmark.id === 'unity-lab') {
            html = this.renderUnityLabModal();
        } else if (landmark.id === 'csharp-hub') {
            html = this.renderCSharpHubModal();
        } else if (landmark.id === 'react-studio') {
            html = this.renderReactStudioModal();
        } else if (landmark.id === 'node-port' || landmark.id === 'mongo-vault') {
            html = this.renderBackendModal(landmark.id);
        } else if (landmark.id === 'gd-edu') {
            html = this.renderEducationModal();
        } else if (landmark.id === 'gd-certs' || landmark.id === 'fs-certs') {
            html = this.renderCertificationsModal(landmark.id === 'gd-certs' ? 'gamedev' : 'fullstack');
        }

        if (this.modalBodyEl) this.modalBodyEl.innerHTML = html;
        if (this.detailModalEl) this.detailModalEl.classList.add('active');

        if (landmark.id === 'haunted') {
            this.initHorrorSimulator();
        }
    }

    closeDetailModal() {
        this.modalActive = false;
        this.currentModal = null;
        if (this.detailModalEl) this.detailModalEl.classList.remove('active');
    }

    togglePhone(force) {
        soundSystem.playInteract();
        this.phoneOpen = force !== undefined ? force : !this.phoneOpen;
        if (this.phoneModalEl) {
            if (this.phoneOpen) {
                this.phoneModalEl.classList.add('active');
                this.renderPhoneApp('quests');
            } else {
                this.phoneModalEl.classList.remove('active');
            }
        }
    }

    toggleRecruiterView(force) {
        soundSystem.playInteract();
        this.recruiterMode = force !== undefined ? force : !this.recruiterMode;
        if (this.recruiterViewEl) {
            if (this.recruiterMode) {
                this.renderFullRecruiterPage();
                this.recruiterViewEl.classList.add('active');
            } else {
                this.recruiterViewEl.classList.remove('active');
            }
        }
    }

    renderHQModal(id) {
        const p = PORTFOLIO_DATA.profile;
        const isGameDev = id === 'gd-hq';
        return `
            <div class="dossier-grid">
                <div class="dossier-hero">
                    <img src="assets/images/male_explorer.jpg" alt="${p.name}" class="dossier-avatar"/>
                    <div class="dossier-meta">
                        <h3>${p.name}</h3>
                        <p class="tagline">${isGameDev ? "Game Developer & Designer" : "Full Stack Web Developer"}</p>
                        <span class="location-badge">📍 ${p.location}</span>
                    </div>
                </div>

                <div class="dossier-section">
                    <h4>🎯 Professional Summary</h4>
                    <p class="summary-text">${p.summary}</p>
                </div>

                <div class="dossier-section">
                    <h4>📡 Direct Contact Channels</h4>
                    <div class="comms-grid">
                        <a href="mailto:${p.email}" class="comm-link" target="_blank">
                            <span class="icon">📧</span>
                            <div><strong>Email</strong><br/><small>${p.email}</small></div>
                        </a>
                        <a href="tel:${p.phone}" class="comm-link">
                            <span class="icon">📱</span>
                            <div><strong>Phone / WhatsApp</strong><br/><small>${p.phone}</small></div>
                        </a>
                        <a href="${p.linkedin}" class="comm-link" target="_blank">
                            <span class="icon">💼</span>
                            <div><strong>LinkedIn</strong><br/><small>Connect on LinkedIn</small></div>
                        </a>
                        <a href="${p.github}" class="comm-link" target="_blank">
                            <span class="icon">🐙</span>
                            <div><strong>GitHub</strong><br/><small>github.com/sathyagokul</small></div>
                        </a>
                    </div>
                </div>

                <div class="dossier-actions">
                    <button class="btn-primary" onclick="window.print()">📥 Print / Save Resume</button>
                    <button class="btn-secondary" onclick="navigator.clipboard.writeText('${p.email}'); alert('Email copied to clipboard!');">📋 Copy Email</button>
                </div>
            </div>
        `;
    }

    renderHauntedHouseModal() {
        const project = PORTFOLIO_DATA.projects.find(p => p.id === 'haunted-house');
        return `
            <div class="project-showcase">
                <div class="project-media">
                    <img src="${project.image}" alt="${project.title}" class="project-banner"/>
                    <div class="live-sim-box">
                        <h5>🕹️ Interactive Atmospheric Flashlight Simulator</h5>
                        <p class="mini-hint">Move mouse/touch across canvas to aim flashlight in the dark mansion</p>
                        <canvas id="horror-sim-canvas" width="600" height="200"></canvas>
                    </div>
                </div>

                <div class="project-details">
                    <h4>Overview</h4>
                    <p>${project.description}</p>

                    <h4>Key Gameplay Systems & Mechanics</h4>
                    <ul class="feature-list">
                        ${project.features.map(f => `<li><span class="bullet">▶</span> ${f}</li>`).join('')}
                    </ul>

                    <h4>Tech Stack & Skills</h4>
                    <div class="tags-cloud">
                        ${project.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    initHorrorSimulator() {
        const canvas = document.getElementById('horror-sim-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let mouseX = canvas.width / 2;
        let mouseY = canvas.height / 2;

        const onMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        };
        canvas.addEventListener('mousemove', onMove);

        const drawSim = () => {
            if (!document.getElementById('horror-sim-canvas')) return;
            ctx.fillStyle = "#09090b";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Haunted Window
            ctx.fillStyle = "#1e293b";
            ctx.fillRect(80, 20, 90, 130);
            ctx.fillRect(430, 20, 90, 130);

            // Door
            ctx.fillStyle = "#1c1917";
            ctx.fillRect(250, 40, 100, 150);

            // Flashlight cone
            const grad = ctx.createRadialGradient(mouseX, mouseY, 15, mouseX, mouseY, 110);
            grad.addColorStop(0, "rgba(255, 235, 180, 0.95)");
            grad.addColorStop(0.5, "rgba(255, 210, 120, 0.35)");
            grad.addColorStop(1, "rgba(0, 0, 0, 0)");

            ctx.globalCompositeOperation = "destination-out";
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(mouseX, mouseY, 110, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalCompositeOperation = "source-over";

            ctx.fillStyle = "#fbbf24";
            ctx.beginPath();
            ctx.arc(mouseX, mouseY, 4, 0, Math.PI * 2);
            ctx.fill();

            requestAnimationFrame(drawSim);
        };
        drawSim();
    }

    renderGameHubModal() {
        const project = PORTFOLIO_DATA.projects.find(p => p.id === 'gamehub');
        return `
            <div class="project-showcase">
                <div class="project-media">
                    <img src="${project.image}" alt="${project.title}" class="project-banner"/>
                </div>

                <div class="project-details">
                    <h4>Overview</h4>
                    <p>${project.description}</p>

                    <h4>Architecture & Full-Stack Features</h4>
                    <ul class="feature-list">
                        ${project.features.map(f => `<li><span class="bullet">▶</span> ${f}</li>`).join('')}
                    </ul>

                    <h4>Technologies & Libraries</h4>
                    <div class="tags-cloud">
                        ${project.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    </div>

                    <div class="interactive-review-box">
                        <h5>💬 Live Review Simulator (MERN Real-Time Feedback Demo)</h5>
                        <div class="mock-chat">
                            <div class="chat-item"><strong>GTA_Fanatic:</strong> GameHub makes discovery super fast! React UI is butter smooth. ⭐⭐⭐⭐⭐</div>
                            <div class="chat-item"><strong>DevValkyrie:</strong> Clean RESTful API architecture with Node.js and MongoDB. 🔥</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderUnityLabModal() {
        const skills = PORTFOLIO_DATA.skillCategories.gameDev.slice(0, 4);
        return `
            <div class="lab-showcase">
                <h4>🎮 Unity 3D & 2D Engine Mechanics</h4>
                <p>Specialized in crafting immersive game mechanics, realistic player physics controllers, collision systems, and 3D environment lighting.</p>
                <div class="skill-bars-list">
                    ${skills.map(s => `
                        <div class="skill-bar-row">
                            <div class="skill-label"><span>${s.name}</span><strong>${s.level}%</strong></div>
                            <div class="skill-track"><div class="skill-fill" style="width: ${s.level}%; background: #2563eb;"></div></div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderCSharpHubModal() {
        const skills = PORTFOLIO_DATA.skillCategories.gameDev.slice(4);
        return `
            <div class="lab-showcase">
                <h4>⚡ C# Scripting & Gameplay Programming</h4>
                <p>Object-oriented game architecture, coroutines, delegate events, animation controllers, and custom HUD design.</p>
                <div class="skill-bars-list">
                    ${skills.map(s => `
                        <div class="skill-bar-row">
                            <div class="skill-label"><span>${s.name}</span><strong>${s.level}%</strong></div>
                            <div class="skill-track"><div class="skill-fill" style="width: ${s.level}%; background: #d97706;"></div></div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderReactStudioModal() {
        const skills = PORTFOLIO_DATA.skillCategories.fullStack.slice(0, 4);
        return `
            <div class="lab-showcase">
                <h4>🌐 React.js Frontend Studio</h4>
                <p>Building dynamic, responsive single page web applications with modular components, modern JavaScript ES6+, and rich CSS layouts.</p>
                <div class="skill-bars-list">
                    ${skills.map(s => `
                        <div class="skill-bar-row">
                            <div class="skill-label"><span>${s.name}</span><strong>${s.level}%</strong></div>
                            <div class="skill-track"><div class="skill-fill" style="width: ${s.level}%; background: #06b6d4;"></div></div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderBackendModal(id) {
        const skills = PORTFOLIO_DATA.skillCategories.fullStack.slice(4);
        return `
            <div class="lab-showcase">
                <h4>🔌 Node.js, Express & MongoDB Datacenter</h4>
                <p>RESTful API endpoints, CRUD operations, database schema modeling, user authentication, and data validation with Postman testing.</p>
                <div class="skill-bars-list">
                    ${skills.map(s => `
                        <div class="skill-bar-row">
                            <div class="skill-label"><span>${s.name}</span><strong>${s.level}%</strong></div>
                            <div class="skill-track"><div class="skill-fill" style="width: ${s.level}%; background: #16a34a;"></div></div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderEducationModal() {
        const edu = PORTFOLIO_DATA.education;
        return `
            <div class="education-showcase">
                <div class="edu-header">
                    <span class="edu-icon">🎓</span>
                    <div>
                        <h3>${edu.institution}</h3>
                        <p class="edu-deg">${edu.degree} (${edu.period})</p>
                        <span class="location-badge">📍 ${edu.location}</span>
                    </div>
                </div>

                <div class="edu-highlights">
                    <h4>Academic & Engineering Focus</h4>
                    <ul>
                        ${edu.highlights.map(h => `<li><span class="bullet">◈</span> ${h}</li>`).join('')}
                    </ul>
                </div>

                <div class="edu-badges">
                    <span class="edu-badge">🎮 Game Dev & 3D Graphics</span>
                    <span class="edu-badge">🌐 Full Stack Web Architecture</span>
                    <span class="edu-badge">⚡ Data Structures & Algorithms</span>
                </div>
            </div>
        `;
    }

    renderCertificationsModal(category) {
        const certs = PORTFOLIO_DATA.certifications.filter(c => c.map === category);
        return `
            <div class="certs-grid">
                ${certs.map(c => `
                    <div class="cert-card">
                        <div class="cert-icon-box">${c.icon}</div>
                        <div class="cert-info">
                            <h4>${c.title}</h4>
                            <p class="issuer">Issued by: <strong>${c.issuer}</strong></p>
                            <p class="cert-desc">${c.desc}</p>
                            <span class="verified-tag">✓ Verified Credential</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderPhoneApp(tab = 'quests') {
        const bodyEl = document.getElementById('phone-app-content');
        if (!bodyEl) return;

        const currentQuests = PORTFOLIO_DATA.quests[this.selectedMap];

        if (tab === 'quests') {
            bodyEl.innerHTML = `
                <div class="phone-quests-app">
                    <h4>📍 ${this.selectedMap === 'gamedev' ? 'Game Dev Missions' : 'Full Stack Missions'}</h4>
                    <div class="phone-list">
                        ${currentQuests.map(q => {
                            const isDone = this.completedQuests.has(q.id);
                            return `
                                <div class="phone-quest-item ${isDone ? 'done' : ''}">
                                    <span class="q-icon">${q.icon}</span>
                                    <div class="q-info">
                                        <strong>${q.title}</strong>
                                        <small>${q.desc}</small>
                                        <span class="q-xp">+${q.xp} REP</span>
                                    </div>
                                    <span class="q-status">${isDone ? 'PASSED ✅' : 'ACTIVE 🧭'}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (tab === 'contacts') {
            const p = PORTFOLIO_DATA.profile;
            bodyEl.innerHTML = `
                <div class="phone-contacts-app">
                    <h4>📞 Contact Book</h4>
                    <div class="phone-list">
                        <a href="tel:${p.phone}" class="phone-contact-row">
                            <span>📱</span>
                            <div><strong>Phone Call / SMS</strong><small>${p.phone}</small></div>
                        </a>
                        <a href="mailto:${p.email}" class="phone-contact-row">
                            <span>📧</span>
                            <div><strong>Send Email</strong><small>${p.email}</small></div>
                        </a>
                        <a href="${p.linkedin}" target="_blank" class="phone-contact-row">
                            <span>💼</span>
                            <div><strong>LinkedIn Profile</strong><small>Open Profile</small></div>
                        </a>
                        <a href="${p.github}" target="_blank" class="phone-contact-row">
                            <span>🐙</span>
                            <div><strong>GitHub Repos</strong><small>github.com/sathyagokul</small></div>
                        </a>
                    </div>
                </div>
            `;
        }
    }

    renderFullRecruiterPage() {
        const p = PORTFOLIO_DATA.profile;
        const edu = PORTFOLIO_DATA.education;
        const container = document.getElementById('recruiter-content-body');
        if (!container) return;

        container.innerHTML = `
            <div class="recruiter-resume-sheet">
                <div class="r-header">
                    <div>
                        <h1 class="r-name">${p.name}</h1>
                        <p class="r-tagline">${p.tagline}</p>
                        <p class="r-contact">📍 ${p.location} | 📞 ${p.phone} | ✉️ ${p.email}</p>
                    </div>
                    <div class="r-socials">
                        <a href="${p.linkedin}" target="_blank" class="btn-r-link">LinkedIn</a>
                        <a href="${p.github}" target="_blank" class="btn-r-link">GitHub</a>
                        <a href="${p.codingProfile}" target="_blank" class="btn-r-link">Coding Profile</a>
                    </div>
                </div>

                <div class="r-section">
                    <h2 class="r-section-title">Professional Summary</h2>
                    <p class="r-text">${p.summary}</p>
                </div>

                <div class="r-section">
                    <h2 class="r-section-title">Education</h2>
                    <div class="r-edu-box">
                        <div class="r-edu-head">
                            <strong>${edu.institution}</strong> — <span class="r-deg">${edu.degree}</span>
                            <span class="r-date">${edu.period}</span>
                        </div>
                        <ul class="r-bullet-list">
                            ${edu.highlights.map(h => `<li>${h}</li>`).join('')}
                        </ul>
                    </div>
                </div>

                <div class="r-section">
                    <h2 class="r-section-title">Projects</h2>
                    ${PORTFOLIO_DATA.projects.map(proj => `
                        <div class="r-project-card">
                            <div class="r-proj-head">
                                <h3>${proj.title} <span class="r-badge">${proj.badge}</span></h3>
                                <span class="r-engine">${proj.engine}</span>
                            </div>
                            <p class="r-text">${proj.description}</p>
                            <div class="r-tags">
                                ${proj.tags.map(t => `<span class="r-tag">${t}</span>`).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="r-section">
                    <h2 class="r-section-title">Technical Skills</h2>
                    <div class="r-skills-grid">
                        <div class="r-skill-box">
                            <h4>🎮 Game Development</h4>
                            <p>${PORTFOLIO_DATA.skillCategories.gameDev.map(s => s.name).join(' • ')}</p>
                        </div>
                        <div class="r-skill-box">
                            <h4>🌐 Full Stack Web Development</h4>
                            <p>${PORTFOLIO_DATA.skillCategories.fullStack.map(s => s.name).join(' • ')}</p>
                        </div>
                    </div>
                </div>

                <div class="r-section">
                    <h2 class="r-section-title">Certifications</h2>
                    <div class="r-certs-list">
                        ${PORTFOLIO_DATA.certifications.map(c => `
                            <div class="r-cert-item">
                                <strong>${c.icon} ${c.title}</strong> — <span>${c.issuer}</span>
                                <p class="r-cert-desc">${c.desc}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
}
