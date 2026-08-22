// Main Game Loop, Camera & Controller for Realistic GTA Simulation
import { AnimeCharacter } from './character.js';
import { World } from './world.js';
import { UIManager } from './ui.js';
import { soundSystem } from './audio.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

        this.world = new World('gamedev');
        this.character = new AnimeCharacter(1200, 1420, 'male');
        this.ui = new UIManager(this);

        this.camera = {
            x: 1200,
            y: 1420,
            zoom: 1.0
        };

        this.input = {
            up: false,
            down: false,
            left: false,
            right: false,
            sprint: false,
            horn: false,
            joystickX: 0,
            joystickY: 0
        };

        this.lastTime = performance.now();
        this.isRunning = false;

        this.initCanvasSize();
        this.bindKeyboard();
        window.addEventListener('resize', () => this.initCanvasSize());
    }

    setWorldMap(mapType) {
        if (this.character.inVehicle) {
            this.character.currentVehicle.exit();
        }
        this.world.setMap(mapType);
        this.character.x = 1200;
        this.character.y = 1420;
        this.camera.x = 1200;
        this.camera.y = 1420;
    }

    initCanvasSize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    bindKeyboard() {
        window.addEventListener('keydown', (e) => {
            if (this.ui.modalActive) {
                if (e.key === 'Escape') this.ui.closeDetailModal();
                return;
            }
            if (this.ui.phoneOpen) {
                if (e.key === 'Escape' || e.key === 'Tab') {
                    e.preventDefault();
                    this.ui.togglePhone(false);
                }
                return;
            }

            const key = e.key.toLowerCase();
            if (key === 'w' || key === 'arrowup') this.input.up = true;
            if (key === 's' || key === 'arrowdown') this.input.down = true;
            if (key === 'a' || key === 'arrowleft') this.input.left = true;
            if (key === 'd' || key === 'arrowright') this.input.right = true;
            if (e.shiftKey || key === 'shift') this.input.sprint = true;
            if (key === 'h') this.input.horn = true;

            if (key === 'e') {
                this.handleInteraction();
            }
            if (key === 'f') {
                this.handleVehicleToggle();
            }
            if (key === 'tab' || key === 'p') {
                e.preventDefault();
                this.ui.togglePhone();
            }
            if (key === 'm') {
                soundSystem.toggleMute();
            }
        });

        window.addEventListener('keyup', (e) => {
            const key = e.key.toLowerCase();
            if (key === 'w' || key === 'arrowup') this.input.up = false;
            if (key === 's' || key === 'arrowdown') this.input.down = false;
            if (key === 'a' || key === 'arrowleft') this.input.left = false;
            if (key === 'd' || key === 'arrowright') this.input.right = false;
            if (!e.shiftKey && key === 'shift') this.input.sprint = false;
            if (key === 'h') this.input.horn = false;
        });
    }

    start() {
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    handleInteraction() {
        const target = this.character.inVehicle ? this.character.currentVehicle : this.character;
        const nearestLandmark = this.world.getNearestLandmark(target.x, target.y);
        if (nearestLandmark) {
            this.ui.openLandmarkModal(nearestLandmark.landmark);
            return;
        }

        const nearestNPC = this.world.getNearestNPC(target.x, target.y);
        if (nearestNPC) {
            soundSystem.playInteract();
            this.ui.showNotification(`💬 ${nearestNPC.name}`, `"${nearestNPC.quote}"`);
            return;
        }
    }

    handleVehicleToggle() {
        if (this.character.inVehicle) {
            this.character.currentVehicle.exit();
            soundSystem.playInteract();
            this.updateSpeedometer(0);
        } else {
            const nearVehicle = this.world.getNearestVehicle(this.character.x, this.character.y);
            if (nearVehicle) {
                nearVehicle.enter(this.character);
                soundSystem.playInteract();
                this.ui.showNotification("DRIVING " + nearVehicle.name.toUpperCase(), "Use WASD to Steer, H for Horn, F to Exit");
            }
        }
    }

    updateSpeedometer(speed) {
        if (!this.ui.speedometerEl) return;
        if (this.character.inVehicle) {
            this.ui.speedometerEl.style.display = 'flex';
            const mph = Math.round(Math.abs(speed) * 12);
            if (this.ui.speedValEl) this.ui.speedValEl.textContent = `${mph} MPH`;
        } else {
            this.ui.speedometerEl.style.display = 'none';
        }
    }

    loop(currentTime) {
        if (!this.isRunning) return;

        const dt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
        this.lastTime = currentTime;

        this.update(dt);
        this.render();

        requestAnimationFrame((t) => this.loop(t));
    }

    update(dt) {
        if (this.ui.modalActive || this.ui.phoneOpen || this.ui.recruiterMode) {
            return;
        }

        this.character.update(dt, this.input, this.world);
        this.world.update(dt);
        for (const v of this.world.vehicles) {
            v.update(dt, this.input, this.world);
        }

        if (this.character.inVehicle) {
            this.updateSpeedometer(this.character.currentVehicle.speed);
        }

        const targetX = this.character.inVehicle ? this.character.currentVehicle.x : this.character.x;
        const targetY = this.character.inVehicle ? this.character.currentVehicle.y : this.character.y;

        this.camera.x += (targetX - this.camera.x) * 0.1;
        this.camera.y += (targetY - this.camera.y) * 0.1;

        const halfW = (this.canvas.width / 2) / this.camera.zoom;
        const halfH = (this.canvas.height / 2) / this.camera.zoom;
        this.camera.x = Math.max(halfW, Math.min(this.world.width - halfW, this.camera.x));
        this.camera.y = Math.max(halfH, Math.min(this.world.height - halfH, this.camera.y));

        this.ui.updateMinimap({
            x: targetX,
            y: targetY,
            angle: this.character.inVehicle ? this.character.currentVehicle.angle : this.character.angle
        }, this.world);

        const landmarkInfo = this.world.getNearestLandmark(targetX, targetY);
        const nearVehicle = !this.character.inVehicle ? this.world.getNearestVehicle(targetX, targetY) : null;
        const nearNPC = this.world.getNearestNPC(targetX, targetY);

        if (landmarkInfo) {
            this.ui.showPrompt(`ENTER ${landmarkInfo.landmark.title.toUpperCase()}`, "E");
        } else if (nearVehicle) {
            this.ui.showPrompt(`DRIVE ${nearVehicle.name.toUpperCase()}`, "F");
        } else if (this.character.inVehicle) {
            this.ui.showPrompt("EXIT VEHICLE", "F");
        } else if (nearNPC) {
            this.ui.showPrompt(`TALK TO ${nearNPC.name.toUpperCase()}`, "E");
        } else {
            this.ui.hidePrompt();
        }
    }

    render() {
        if (!this.ctx) return;
        const ctx = this.ctx;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.save();
        ctx.translate(this.canvas.width / 2, this.canvas.height / 2);
        ctx.scale(this.camera.zoom, this.camera.zoom);
        ctx.translate(-this.camera.x, -this.camera.y);

        const viewRect = {
            x: this.camera.x - (this.canvas.width / 2) / this.camera.zoom,
            y: this.camera.y - (this.canvas.height / 2) / this.camera.zoom,
            w: this.canvas.width / this.camera.zoom,
            h: this.canvas.height / this.camera.zoom
        };

        this.world.render(ctx, viewRect);

        for (const v of this.world.vehicles) {
            v.render(ctx);
        }

        this.character.render(ctx);

        ctx.restore();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.gameInstance = new Game();
});
