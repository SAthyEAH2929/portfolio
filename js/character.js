// 2D Anime Character Model with Realistic GTA Urban Style
import { soundSystem } from './audio.js';

export class AnimeCharacter {
    constructor(x = 1200, y = 1400, gender = 'male') {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.angle = 0;
        this.gender = gender;
        this.speed = 3.6;
        this.sprintMultiplier = 1.75;
        this.isSprinting = false;
        this.isMoving = false;
        this.inVehicle = false;
        this.currentVehicle = null;
        this.radius = 18;

        this.animTime = 0;
        this.walkFrame = 0;
        this.footstepTimer = 0;

        this.updateGenderStyles();
    }

    setGender(gender) {
        this.gender = gender;
        this.updateGenderStyles();
    }

    updateGenderStyles() {
        if (this.gender === 'male') {
            this.name = "Ren Gokul";
            this.title = "Urban Game Dev Explorer";
            this.themeColor = "#0284c7";
            this.hairColor = "#1e293b";
            this.jacketColor = "#2563eb"; // Blue urban jacket
            this.shirtColor = "#f8fafc";
            this.pantsColor = "#334155"; // Dark denim jeans
            this.skinColor = "#fed7aa";
            this.shoeColor = "#ffffff";
        } else {
            this.name = "Aoi Maya";
            this.title = "Urban Full-Stack Explorer";
            this.themeColor = "#e11d48";
            this.hairColor = "#2e1065";
            this.jacketColor = "#e11d48"; // Crimson bomber jacket
            this.shirtColor = "#18181b";
            this.pantsColor = "#27272a"; // Slim black pants
            this.skinColor = "#fed7aa";
            this.shoeColor = "#ffffff";
        }
    }

    update(dt, inputState, world) {
        if (this.inVehicle) return;

        let dx = 0;
        let dy = 0;

        if (inputState.up) dy -= 1;
        if (inputState.down) dy += 1;
        if (inputState.left) dx -= 1;
        if (inputState.right) dx += 1;

        if (inputState.joystickX !== 0 || inputState.joystickY !== 0) {
            dx = inputState.joystickX;
            dy = inputState.joystickY;
        }

        const len = Math.hypot(dx, dy);
        this.isMoving = len > 0.05;
        this.isSprinting = inputState.sprint && this.isMoving;

        if (this.isMoving) {
            const currentSpeed = this.speed * (this.isSprinting ? this.sprintMultiplier : 1.0);
            const normX = dx / (len > 1 ? len : 1);
            const normY = dy / (len > 1 ? len : 1);

            this.vx = normX * currentSpeed;
            this.vy = normY * currentSpeed;

            const targetAngle = Math.atan2(normY, normX);
            let angleDiff = targetAngle - this.angle;
            while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
            while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
            this.angle += angleDiff * 0.25;

            const nextX = this.x + this.vx;
            const nextY = this.y + this.vy;

            if (!world.checkCollision(nextX, this.y, this.radius)) {
                this.x = nextX;
            }
            if (!world.checkCollision(this.x, nextY, this.radius)) {
                this.y = nextY;
            }

            this.animTime += dt * (this.isSprinting ? 14 : 9);
            this.walkFrame = Math.sin(this.animTime);

            this.footstepTimer += dt * (this.isSprinting ? 2.5 : 1.5);
            if (this.footstepTimer > 0.35) {
                soundSystem.playFootstep();
                this.footstepTimer = 0;
            }
        } else {
            this.vx = 0;
            this.vy = 0;
            this.animTime += dt * 2;
            this.walkFrame = 0;
        }
    }

    render(ctx) {
        if (this.inVehicle) return;

        // Realistic Soft Ground Shadow
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
        ctx.beginPath();
        ctx.ellipse(0, 14, 15, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.rotate(this.angle + Math.PI / 2);

        const walkOffset = this.walkFrame * 6;

        // 1. Legs / Denim Jeans
        ctx.fillStyle = this.pantsColor;
        ctx.beginPath();
        ctx.roundRect(-9, -4 + walkOffset, 6, 17, 3);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(3, -4 - walkOffset, 6, 17, 3);
        ctx.fill();

        // White Sneakers
        ctx.fillStyle = this.shoeColor;
        ctx.fillRect(-9, 10 + walkOffset, 6, 4);
        ctx.fillRect(3, 10 - walkOffset, 6, 4);

        // 2. Torso / Urban Jacket
        ctx.fillStyle = this.jacketColor;
        ctx.beginPath();
        ctx.roundRect(-12, -12, 24, 20, 5);
        ctx.fill();

        // Inner T-Shirt
        ctx.fillStyle = this.shirtColor;
        ctx.beginPath();
        ctx.moveTo(-4, -12);
        ctx.lineTo(0, 0);
        ctx.lineTo(4, -12);
        ctx.closePath();
        ctx.fill();

        // 3. Arms & Hands
        ctx.fillStyle = this.jacketColor;
        ctx.beginPath();
        ctx.roundRect(-15, -10 - walkOffset * 0.8, 5, 14, 3);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(10, -10 + walkOffset * 0.8, 5, 14, 3);
        ctx.fill();

        // Hands
        ctx.fillStyle = this.skinColor;
        ctx.beginPath();
        ctx.arc(-12.5, 4 - walkOffset * 0.8, 2.5, 0, Math.PI * 2);
        ctx.arc(12.5, 4 + walkOffset * 0.8, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // 4. Head & Hair
        ctx.fillStyle = this.skinColor;
        ctx.beginPath();
        ctx.arc(0, -14, 9, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(-3.5, -16, 1.5, 0, Math.PI * 2);
        ctx.arc(3.5, -16, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Anime Hairstyle
        ctx.fillStyle = this.hairColor;
        ctx.beginPath();
        if (this.gender === 'male') {
            ctx.moveTo(-10, -14);
            ctx.lineTo(-13, -23);
            ctx.lineTo(-6, -20);
            ctx.lineTo(-2, -25);
            ctx.lineTo(2, -21);
            ctx.lineTo(7, -24);
            ctx.lineTo(12, -18);
            ctx.lineTo(10, -12);
            ctx.closePath();
            ctx.fill();
        } else {
            ctx.moveTo(-11, -10);
            ctx.lineTo(-14, -22);
            ctx.lineTo(-5, -24);
            ctx.lineTo(5, -24);
            ctx.lineTo(14, -22);
            ctx.lineTo(11, -10);
            ctx.lineTo(8, -14);
            ctx.lineTo(-8, -14);
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }
}
