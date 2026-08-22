// Realistic GTA Vehicles System (Muscle Cars, Sedans, Street Bikes)
import { soundSystem } from './audio.js';

export class Vehicle {
    constructor(id, type, x, y, angle = 0, color = "#2563eb", name = "Vigero Muscle GT") {
        this.id = id;
        this.type = type; // 'car' | 'bike' | 'sedan'
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = 0;
        this.maxSpeed = type === 'bike' ? 7.6 : (type === 'car' ? 8.4 : 7.2);
        this.accel = type === 'bike' ? 0.22 : 0.18;
        this.friction = 0.96;
        this.turnSpeed = type === 'bike' ? 0.055 : 0.045;
        this.color = color;
        this.name = name;
        this.isOccupied = false;
        this.driver = null;

        this.width = type === 'bike' ? 22 : 36;
        this.length = type === 'bike' ? 46 : 72;

        this.tireParticles = [];
    }

    enter(character) {
        this.isOccupied = true;
        this.driver = character;
        character.inVehicle = true;
        character.currentVehicle = this;
        soundSystem.startEngineSound();
    }

    exit() {
        if (!this.driver) return;
        this.driver.x = this.x + Math.cos(this.angle + Math.PI / 2) * (this.width / 2 + 25);
        this.driver.y = this.y + Math.sin(this.angle + Math.PI / 2) * (this.width / 2 + 25);
        this.driver.inVehicle = false;
        this.driver.currentVehicle = null;
        this.driver = null;
        this.isOccupied = false;
        soundSystem.stopEngineSound();
    }

    update(dt, inputState, world) {
        if (this.isOccupied) {
            let forward = 0;
            let steer = 0;

            if (inputState.up) forward += 1;
            if (inputState.down) forward -= 0.6;
            if (inputState.left) steer -= 1;
            if (inputState.right) steer += 1;

            if (inputState.joystickX !== 0 || inputState.joystickY !== 0) {
                forward = -inputState.joystickY;
                steer = inputState.joystickX;
            }

            if (inputState.horn) {
                soundSystem.playCarHorn();
                inputState.horn = false;
            }

            if (forward > 0) {
                this.speed += this.accel;
                if (this.speed > this.maxSpeed) this.speed = this.maxSpeed;
            } else if (forward < 0) {
                this.speed -= this.accel * 0.7;
                if (this.speed < -this.maxSpeed * 0.45) this.speed = -this.maxSpeed * 0.45;
            } else {
                this.speed *= this.friction;
            }

            if (Math.abs(this.speed) > 0.2) {
                const dir = this.speed >= 0 ? 1 : -1;
                this.angle += steer * this.turnSpeed * dir;

                if (Math.abs(steer) > 0.8 && Math.abs(this.speed) > 4.2) {
                    soundSystem.playDriftScreech();
                    for (let i = 0; i < 2; i++) {
                        this.tireParticles.push({
                            x: this.x - Math.cos(this.angle) * (this.length * 0.4) + (Math.random() - 0.5) * 8,
                            y: this.y - Math.sin(this.angle) * (this.length * 0.4) + (Math.random() - 0.5) * 8,
                            radius: 4 + Math.random() * 4,
                            alpha: 0.5,
                            life: 0.35,
                            maxLife: 0.35
                        });
                    }
                }
            }

            soundSystem.updateEngineSound(this.speed, this.maxSpeed);

            const vx = Math.cos(this.angle) * this.speed;
            const vy = Math.sin(this.angle) * this.speed;

            const nextX = this.x + vx;
            const nextY = this.y + vy;

            if (!world.checkCollision(nextX, this.y, this.width / 2)) {
                this.x = nextX;
            } else {
                this.speed *= -0.3;
            }

            if (!world.checkCollision(this.x, nextY, this.width / 2)) {
                this.y = nextY;
            } else {
                this.speed *= -0.3;
            }

            if (this.driver) {
                this.driver.x = this.x;
                this.driver.y = this.y;
                this.driver.angle = this.angle;
            }
        } else {
            this.speed *= 0.9;
        }

        for (let i = this.tireParticles.length - 1; i >= 0; i--) {
            const p = this.tireParticles[i];
            p.life -= dt;
            p.radius += dt * 6;
            p.alpha = (p.life / p.maxLife) * 0.5;
            if (p.life <= 0) {
                this.tireParticles.splice(i, 1);
            }
        }
    }

    render(ctx) {
        // Render Tire Smoke
        ctx.save();
        for (const p of this.tireParticles) {
            ctx.fillStyle = "rgba(200, 200, 200, " + p.alpha + ")";
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        // Realistic Ground Shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
        ctx.beginPath();
        ctx.roundRect(-this.length / 2 + 3, -this.width / 2 + 3, this.length, this.width, 8);
        ctx.fill();

        // Realistic Headlight Beams (Warm Daytime Beam)
        if (this.isOccupied) {
            const grad = ctx.createRadialGradient(this.length / 2, 0, 10, this.length / 2 + 120, 0, 80);
            grad.addColorStop(0, "rgba(255, 255, 220, 0.35)");
            grad.addColorStop(1, "rgba(255, 255, 220, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(this.length / 2, -this.width / 3);
            ctx.lineTo(this.length / 2 + 130, -50);
            ctx.lineTo(this.length / 2 + 130, 50);
            ctx.lineTo(this.length / 2, this.width / 3);
            ctx.closePath();
            ctx.fill();
        }

        if (this.type === 'car' || this.type === 'sedan') {
            // Metallic Car Body
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.roundRect(-this.length / 2, -this.width / 2, this.length, this.width, 8);
            ctx.fill();

            // Twin Racing Stripes for Muscle GT
            if (this.type === 'car') {
                ctx.fillStyle = "#0f172a";
                ctx.fillRect(-this.length / 2, -4, this.length, 3);
                ctx.fillRect(-this.length / 2, 2, this.length, 3);
            }

            // Dark Roof
            ctx.fillStyle = "#1e293b";
            ctx.beginPath();
            ctx.roundRect(-this.length * 0.2, -this.width * 0.36, this.length * 0.45, this.width * 0.72, 4);
            ctx.fill();

            // Glass Windshield
            ctx.fillStyle = "rgba(148, 163, 184, 0.8)";
            ctx.beginPath();
            ctx.roundRect(-this.length * 0.1, -this.width * 0.3, this.length * 0.3, this.width * 0.6, 3);
            ctx.fill();

            // Front Headlights
            ctx.fillStyle = "#fef08a";
            ctx.fillRect(this.length / 2 - 3, -this.width / 2 + 3, 3, 7);
            ctx.fillRect(this.length / 2 - 3, this.width / 2 - 10, 3, 7);

            // Red Rear Brake Lights
            ctx.fillStyle = "#dc2626";
            ctx.fillRect(-this.length / 2, -this.width / 2 + 4, 3, this.width - 8);

        } else if (this.type === 'bike') {
            // Street Bike Body
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.roundRect(-this.length / 2, -this.width / 2, this.length, this.width, 5);
            ctx.fill();

            // Front & Rear Rubber Tires
            ctx.fillStyle = "#18181b";
            ctx.fillRect(-this.length / 2 + 2, -this.width * 0.25, 12, this.width * 0.5);
            ctx.fillRect(this.length / 2 - 14, -this.width * 0.25, 12, this.width * 0.5);

            // Seat & Handlebars
            ctx.fillStyle = "#27272a";
            ctx.fillRect(-4, -this.width * 0.35, 14, this.width * 0.7);
            ctx.fillStyle = "#fef08a";
            ctx.fillRect(this.length / 2 - 3, -3, 3, 6);
        }

        ctx.restore();
    }
}
