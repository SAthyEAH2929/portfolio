// Realistic GTA Open World Engine supporting Map 1 (Game Dev) and Map 2 (Full Stack)
import { Vehicle } from './vehicles.js';

export class World {
    constructor(mapType = 'gamedev') {
        this.width = 2600;
        this.height = 2400;
        this.animTime = 0;
        this.setMap(mapType);
    }

    setMap(mapType) {
        this.mapType = mapType; // 'gamedev' | 'fullstack'

        if (mapType === 'gamedev') {
            this.mapTitle = "Game Development Metropolis";
            this.mapSubtitle = "Unity 3D, C# Game Mechanics, Level Design & 3D Horror Game";

            this.landmarks = [
                {
                    id: "gd-hq",
                    title: "Sathya Game Studios",
                    tagline: "Game Developer Bio & Dossier",
                    icon: "🏢",
                    color: "#2563eb",
                    x: 1200,
                    y: 1300,
                    radius: 80,
                    building: { x: 1060, y: 1100, w: 280, h: 180, color: "#1e293b", roofColor: "#334155", sign: "SATHYA GAME STUDIOS" }
                },
                {
                    id: "haunted",
                    title: "Haunted House (3D Game)",
                    tagline: "Unity 3D Horror Exploration",
                    icon: "🏚️",
                    color: "#15803d",
                    x: 480,
                    y: 560,
                    radius: 80,
                    building: { x: 340, y: 380, w: 280, h: 160, color: "#292524", roofColor: "#44403c", sign: "HAUNTED HOUSE 3D" }
                },
                {
                    id: "unity-lab",
                    title: "Unity Engine & Physics Lab",
                    tagline: "2D/3D Mechanics, Controllers & AI",
                    icon: "🎮",
                    color: "#0284c7",
                    x: 1950,
                    y: 560,
                    radius: 80,
                    building: { x: 1810, y: 380, w: 280, h: 160, color: "#1e293b", roofColor: "#0f172a", sign: "UNITY 3D LAB" }
                },
                {
                    id: "csharp-hub",
                    title: "C# Scripting & Level Design",
                    tagline: "Gameplay Systems & Lighting",
                    icon: "⚡",
                    color: "#d97706",
                    x: 500,
                    y: 1860,
                    radius: 80,
                    building: { x: 360, y: 1680, w: 280, h: 160, color: "#3b2f1e", roofColor: "#57442a", sign: "C# SCRIPTING HUB" }
                },
                {
                    id: "gd-edu",
                    title: "KSR Tech Academy",
                    tagline: "B.Tech IT (2023 - 2027)",
                    icon: "🎓",
                    color: "#4f46e5",
                    x: 1950,
                    y: 1860,
                    radius: 80,
                    building: { x: 1810, y: 1680, w: 280, h: 160, color: "#1e1b4b", roofColor: "#312e81", sign: "KSR TECH ACADEMY" }
                },
                {
                    id: "gd-certs",
                    title: "Game Dev Honors Vault",
                    tagline: "Unity 3D & C# Certifications",
                    icon: "🏆",
                    color: "#ca8a04",
                    x: 1200,
                    y: 600,
                    radius: 80,
                    building: { x: 1060, y: 420, w: 280, h: 160, color: "#1e293b", roofColor: "#475569", sign: "GAME DEV HONORS" }
                }
            ];

            this.vehicles = [
                new Vehicle("v1", "car", 1320, 1420, 0, "#2563eb", "Vigero Muscle GT"),
                new Vehicle("v2", "bike", 450, 720, Math.PI / 2, "#16a34a", "Sanchez Street Bike"),
                new Vehicle("v3", "car", 1880, 720, -Math.PI / 2, "#dc2626", "Coquette Sports Coupe"),
                new Vehicle("v4", "car", 1120, 1420, Math.PI, "#eab308", "Downtown Taxi Sedan")
            ];

            this.npcs = [
                { name: "Dev Marcus", x: 1350, y: 1250, color: "#3b82f6", quote: "Sathya's Haunted House 3D project has intense volumetric lighting and suspense mechanics!", dir: 1, minX: 1300, maxX: 1550, speed: 1.1 },
                { name: "Gamer Chloe", x: 1800, y: 650, color: "#ec4899", quote: "Unity player controller feels super responsive. Level design is solid!", dir: 1, minX: 1750, maxX: 1950, speed: 1.0 },
                { name: "Professor KSR", x: 1800, y: 1750, color: "#818cf8", quote: "Sathya excels in B.Tech Information Technology at KSR College of Technology!", dir: 1, minX: 1750, maxX: 1950, speed: 0.8 }
            ];

        } else {
            this.mapTitle = "Full-Stack Dev Coastline";
            this.mapSubtitle = "React, Node.js, Express, MongoDB, RESTful APIs & GameHub Social Platform";

            this.landmarks = [
                {
                    id: "fs-hq",
                    title: "Sathya Web HQ",
                    tagline: "Full-Stack Engineer Bio & Dossier",
                    icon: "🏢",
                    color: "#0284c7",
                    x: 1200,
                    y: 1300,
                    radius: 80,
                    building: { x: 1060, y: 1100, w: 280, h: 180, color: "#0f172a", roofColor: "#1e293b", sign: "SATHYA WEB HQ" }
                },
                {
                    id: "gamehub",
                    title: "GameHub Social Platform HQ",
                    tagline: "Full Stack MERN Community App",
                    icon: "🕹️",
                    color: "#db2777",
                    x: 480,
                    y: 560,
                    radius: 80,
                    building: { x: 340, y: 380, w: 280, h: 160, color: "#3b0764", roofColor: "#581c87", sign: "GAMEHUB SOCIAL HQ" }
                },
                {
                    id: "react-studio",
                    title: "React Frontend Studio",
                    tagline: "Component Architecture & UI/UX",
                    icon: "🌐",
                    color: "#06b6d4",
                    x: 1950,
                    y: 560,
                    radius: 80,
                    building: { x: 1810, y: 380, w: 280, h: 160, color: "#0c4a6e", roofColor: "#0369a1", sign: "REACT UI STUDIO" }
                },
                {
                    id: "node-port",
                    title: "Node & Express Terminal",
                    tagline: "RESTful APIs & Backend Architecture",
                    icon: "🔌",
                    color: "#16a34a",
                    x: 500,
                    y: 1860,
                    radius: 80,
                    building: { x: 360, y: 1680, w: 280, h: 160, color: "#14532d", roofColor: "#15803d", sign: "NODE.JS SERVER TERMINAL" }
                },
                {
                    id: "mongo-vault",
                    title: "MongoDB Cloud Datacenter",
                    tagline: "Database Schemas & Data Management",
                    icon: "🍃",
                    color: "#10b981",
                    x: 1950,
                    y: 1860,
                    radius: 80,
                    building: { x: 1810, y: 1680, w: 280, h: 160, color: "#064e3b", roofColor: "#047857", sign: "MONGODB DATACENTER" }
                },
                {
                    id: "fs-certs",
                    title: "Infosys Honors Vault",
                    tagline: "Infosys Springboard MERN & REST APIs",
                    icon: "🏆",
                    color: "#eab308",
                    x: 1200,
                    y: 600,
                    radius: 80,
                    building: { x: 1060, y: 420, w: 280, h: 160, color: "#1e293b", roofColor: "#334155", sign: "INFOSYS HONORS VAULT" }
                }
            ];

            this.vehicles = [
                new Vehicle("v1", "car", 1320, 1420, 0, "#dc2626", "Turismo Supercar"),
                new Vehicle("v2", "bike", 450, 720, Math.PI / 2, "#0284c7", "Faggio Street Cruiser"),
                new Vehicle("v3", "car", 1880, 720, -Math.PI / 2, "#eab308", "Coastal Sports Sedan"),
                new Vehicle("v4", "car", 1120, 1420, Math.PI, "#16a34a", "Green City Hybrid")
            ];

            this.npcs = [
                { name: "Tech Lead Dave", x: 1350, y: 1250, color: "#0284c7", quote: "GameHub's real-time review system and JWT auth implementation is super clean!", dir: 1, minX: 1300, maxX: 1550, speed: 1.1 },
                { name: "Engineer Maya", x: 1800, y: 650, color: "#ec4899", quote: "React components are modular and state management is very well handled!", dir: 1, minX: 1750, maxX: 1950, speed: 1.0 },
                { name: "Infosys Evaluator", x: 1250, y: 720, color: "#eab308", quote: "Sathya holds Infosys Springboard certifications in MERN & RESTful API development!", dir: -1, minX: 1100, maxX: 1300, speed: 0.9 }
            ];
        }

        // Shared Obstacles
        this.obstacles = [
            ...this.landmarks.map(l => ({
                x: l.building.x,
                y: l.building.y,
                w: l.building.w,
                h: l.building.h
            })),
            { x: 100, y: 950, w: 200, h: 500 },
            { x: 2300, y: 950, w: 200, h: 500 },
            { x: 500, y: 1000, w: 240, h: 180 },
            { x: 1700, y: 1000, w: 240, h: 180 },
            { x: 1150, y: 900, w: 100, h: 100 }
        ];

        // Trees in parks and sidewalks
        this.trees = [
            { x: 300, y: 250, r: 24 },
            { x: 750, y: 250, r: 28 },
            { x: 1650, y: 250, r: 26 },
            { x: 2150, y: 250, r: 24 },
            { x: 300, y: 1250, r: 28 },
            { x: 800, y: 1250, r: 26 },
            { x: 1650, y: 1250, r: 24 },
            { x: 2150, y: 1250, r: 28 },
            { x: 300, y: 2100, r: 26 },
            { x: 750, y: 2100, r: 28 },
            { x: 1650, y: 2100, r: 24 },
            { x: 2150, y: 2100, r: 26 }
        ];
    }

    update(dt) {
        this.animTime += dt;

        for (const npc of this.npcs) {
            npc.x += npc.dir * npc.speed;
            if (npc.x > npc.maxX) {
                npc.x = npc.maxX;
                npc.dir = -1;
            } else if (npc.x < npc.minX) {
                npc.x = npc.minX;
                npc.dir = 1;
            }
        }
    }

    checkCollision(x, y, radius) {
        if (x - radius < 40 || x + radius > this.width - 40 || y - radius < 40 || y + radius > this.height - 40) {
            return true;
        }

        for (const obs of this.obstacles) {
            if (
                x + radius > obs.x &&
                x - radius < obs.x + obs.w &&
                y + radius > obs.y &&
                y - radius < obs.y + obs.h
            ) {
                return true;
            }
        }
        return false;
    }

    getNearestLandmark(x, y) {
        for (const lm of this.landmarks) {
            const dist = Math.hypot(x - lm.x, y - lm.y);
            if (dist <= lm.radius) {
                return { landmark: lm, distance: dist };
            }
        }
        return null;
    }

    getNearestVehicle(x, y) {
        for (const v of this.vehicles) {
            if (!v.isOccupied) {
                const dist = Math.hypot(x - v.x, y - v.y);
                if (dist < 60) {
                    return v;
                }
            }
        }
        return null;
    }

    getNearestNPC(x, y) {
        for (const npc of this.npcs) {
            const dist = Math.hypot(x - npc.x, y - npc.y);
            if (dist < 60) {
                return npc;
            }
        }
        return null;
    }

    render(ctx, viewRect) {
        // 1. Realistic City Terrain (Sunny Grass / Urban Ground)
        ctx.fillStyle = this.mapType === 'gamedev' ? "#2d4a22" : "#365314"; // Rich green lawn
        ctx.fillRect(viewRect.x, viewRect.y, viewRect.w, viewRect.h);

        // Concrete Sidewalk City Blocks
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(80, 80, 2440, 2240);

        // 2. Realistic Asphalt Roads & Crosswalks
        this.renderRealisticRoads(ctx);

        // 3. Central Plaza / Park
        this.renderPlaza(ctx);

        // 4. Buildings & Real Architectural Facades
        this.renderBuildings(ctx);

        // 5. Lush Trees & Vegetation
        this.renderTrees(ctx);

        // 6. Interactive Ground Beacons
        this.renderBeacons(ctx);

        // 7. Pedestrian NPCs
        this.renderNPCs(ctx);
    }

    renderRealisticRoads(ctx) {
        // Dark Asphalt Road Surface
        ctx.fillStyle = "#334155";

        // Horizontal Avenues
        ctx.fillRect(80, 700, 2440, 140);
        ctx.fillRect(80, 1400, 2440, 140);

        // Vertical Boulevards
        ctx.fillRect(400, 80, 140, 2240);
        ctx.fillRect(1130, 80, 140, 2240);
        ctx.fillRect(1870, 80, 140, 2240);

        // Concrete Road Curbs
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 3;
        ctx.strokeRect(80, 700, 2440, 140);
        ctx.strokeRect(80, 1400, 2440, 140);
        ctx.strokeRect(400, 80, 140, 2240);
        ctx.strokeRect(1130, 80, 140, 2240);
        ctx.strokeRect(1870, 80, 140, 2240);

        // Yellow Center Dashed Lines (Classic GTA Road Markings)
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 3;
        ctx.setLineDash([24, 20]);

        ctx.beginPath();
        ctx.moveTo(80, 770);
        ctx.lineTo(2520, 770);
        ctx.moveTo(80, 1470);
        ctx.lineTo(2520, 1470);
        ctx.moveTo(470, 80);
        ctx.lineTo(470, 2320);
        ctx.moveTo(1200, 80);
        ctx.lineTo(1200, 2320);
        ctx.moveTo(1940, 80);
        ctx.lineTo(1940, 2320);
        ctx.stroke();

        ctx.setLineDash([]);

        // White Zebra Crosswalks at Intersections
        this.renderCrosswalk(ctx, 330, 700, 70, 140, true);
        this.renderCrosswalk(ctx, 540, 700, 70, 140, true);
        this.renderCrosswalk(ctx, 1060, 700, 70, 140, true);
        this.renderCrosswalk(ctx, 1270, 700, 70, 140, true);
        this.renderCrosswalk(ctx, 1800, 700, 70, 140, true);
        this.renderCrosswalk(ctx, 2010, 700, 70, 140, true);

        this.renderCrosswalk(ctx, 330, 1400, 70, 140, true);
        this.renderCrosswalk(ctx, 540, 1400, 70, 140, true);
        this.renderCrosswalk(ctx, 1060, 1400, 70, 140, true);
        this.renderCrosswalk(ctx, 1270, 1400, 70, 140, true);
        this.renderCrosswalk(ctx, 1800, 1400, 70, 140, true);
        this.renderCrosswalk(ctx, 2010, 1400, 70, 140, true);
    }

    renderCrosswalk(ctx, x, y, w, h, isVertical) {
        ctx.fillStyle = "#ffffff";
        const stripeCount = 6;
        for (let i = 0; i < stripeCount; i++) {
            if (isVertical) {
                ctx.fillRect(x, y + i * (h / stripeCount) + 3, w, (h / stripeCount) - 6);
            } else {
                ctx.fillRect(x + i * (w / stripeCount) + 3, y, (w / stripeCount) - 6, h);
            }
        }
    }

    renderPlaza(ctx) {
        // Central Public Park
        ctx.fillStyle = "#15803d";
        ctx.beginPath();
        ctx.roundRect(1100, 850, 200, 200, 20);
        ctx.fill();

        // Stone Border
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 4;
        ctx.stroke();

        // Fountain in center
        ctx.fillStyle = "#0284c7";
        ctx.beginPath();
        ctx.arc(1200, 950, 50, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 3;
        ctx.stroke();

        // Water ripple
        ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
        ctx.beginPath();
        ctx.arc(1200, 950, 20 + Math.sin(this.animTime * 3) * 6, 0, Math.PI * 2);
        ctx.fill();
    }

    renderBuildings(ctx) {
        for (const obs of this.obstacles) {
            // Realistic Soft Building Shadow (Cast toward South-East)
            ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
            ctx.fillRect(obs.x + 14, obs.y + 14, obs.w, obs.h);

            // Brick / Concrete Facade
            ctx.fillStyle = "#475569";
            ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

            // Roof
            ctx.fillStyle = "#334155";
            ctx.fillRect(obs.x + 8, obs.y + 8, obs.w - 16, obs.h - 16);

            // Roof Parapet / Edge
            ctx.strokeStyle = "#1e293b";
            ctx.lineWidth = 2;
            ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
        }

        // Landmark Specific Buildings
        for (const lm of this.landmarks) {
            const b = lm.building;

            ctx.fillStyle = b.roofColor;
            ctx.fillRect(b.x + 8, b.y + 8, b.w - 16, b.h - 16);

            // Signboard Banner on Roof
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = lm.color;
            ctx.lineWidth = 3;

            const signW = b.w - 30;
            const signH = 34;
            const signX = b.x + 15;
            const signY = b.y + b.h / 2 - signH / 2;

            ctx.beginPath();
            ctx.roundRect(signX, signY, signW, signH, 6);
            ctx.fill();
            ctx.stroke();

            // Signboard Text
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 13px 'Outfit', sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(b.sign, signX + signW / 2, signY + signH / 2);
        }
    }

    renderTrees(ctx) {
        for (const t of this.trees) {
            // Tree Shadow
            ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
            ctx.beginPath();
            ctx.ellipse(t.x + 8, t.y + 8, t.r, t.r * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();

            // Lush Tree Canopy
            const grad = ctx.createRadialGradient(t.x - 4, t.y - 4, 4, t.x, t.y, t.r);
            grad.addColorStop(0, "#4ade80");
            grad.addColorStop(0.7, "#16a34a");
            grad.addColorStop(1, "#14532d");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
            ctx.fill();

            // Tree Trunk center
            ctx.fillStyle = "#78350f";
            ctx.beginPath();
            ctx.arc(t.x, t.y, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    renderBeacons(ctx) {
        for (const lm of this.landmarks) {
            const pulse = (Math.sin(this.animTime * 3) + 1) / 2;
            const r = 24 + pulse * 10;

            ctx.save();
            ctx.translate(lm.x, lm.y);

            // Ground Target Ring
            ctx.strokeStyle = lm.color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.stroke();

            // Soft Fill
            ctx.fillStyle = lm.color + "33";
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.fill();

            // Floating Landmark Pin
            const floatY = -35 + Math.sin(this.animTime * 4) * 4;
            ctx.fillStyle = "#0f172a";
            ctx.strokeStyle = lm.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-22, floatY - 22, 44, 44, 10);
            ctx.fill();
            ctx.stroke();

            ctx.font = "22px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(lm.icon, 0, floatY);

            // District Title
            ctx.font = "bold 13px 'Outfit', sans-serif";
            ctx.fillStyle = "#0f172a";
            ctx.fillText(lm.title, 0, 36);

            ctx.restore();
        }
    }

    renderNPCs(ctx) {
        for (const npc of this.npcs) {
            ctx.save();
            ctx.translate(npc.x, npc.y);

            ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
            ctx.beginPath();
            ctx.ellipse(0, 10, 12, 6, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = npc.color;
            ctx.beginPath();
            ctx.roundRect(-8, -10, 16, 20, 5);
            ctx.fill();

            ctx.fillStyle = "#fed7aa";
            ctx.beginPath();
            ctx.arc(0, -14, 8, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#1e293b";
            ctx.beginPath();
            ctx.arc(0, -16, 8, Math.PI, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
            ctx.fillRect(-35, -34, 70, 16);
            ctx.fillStyle = "#ffffff";
            ctx.font = "10px 'Outfit', sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(npc.name, 0, -26);

            ctx.restore();
        }
    }
}
