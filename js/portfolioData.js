// Portfolio Data for Sathya Naryananan B
export const PORTFOLIO_DATA = {
    profile: {
        name: "Sathya Naryananan B",
        alias: "Gokul",
        tagline: "Game Developer & Designer | Full Stack Web Developer",
        email: "sathyagokul729@gmail.com",
        phone: "+91 8344149455",
        location: "Namakkal, Tamil Nadu, India",
        linkedin: "https://www.linkedin.com/in/sathyanaryananan-b",
        github: "https://github.com/sathyagokul",
        codingProfile: "https://leetcode.com/sathyagokul729",
        summary: `Passionate Game Developer and Designer who enjoys building immersive 2D and 3D game experiences using Unity and C#. I love designing interactive gameplay systems, creating engaging levels, and turning ideas into fun and playable games. Along with game development, I also have experience in Full Stack Web Development using the MERN stack, which helps me build dynamic web features like user authentication, real-time feedback, and data management. I am always eager to learn new technologies and create better gaming and web experiences.`
    },
    education: {
        institution: "K S Rangasamy College of Technology",
        location: "Namakkal, Tamil Nadu",
        degree: "B.Tech in Information Technology",
        period: "2023 – 2027",
        status: "Pursuing Undergrad",
        highlights: [
            "Core focus on Game Engine Architecture, Data Structures & Algorithms, and Computer Networks",
            "Active member of Campus Game Development & Tech Innovation Clubs",
            "Specialized projects in Unity 3D Real-time Rendering & MERN Stack Applications"
        ]
    },
    projects: [
        {
            id: "haunted-house",
            title: "Haunted House (3D Game)",
            badge: "3D Horror Game",
            category: "Game Development",
            engine: "Unity Engine & C#",
            shortDesc: "Immersive 3D horror exploration game with realistic suspense mechanics, atmospheric lighting, and interactive level puzzles.",
            description: `Developed a suspenseful 3D horror exploration game using Unity and C#. Focused on crafting an intense player experience through interactive environments, realistic physics, custom lighting systems, and responsive player navigation controllers. Designed atmospheric level layouts with dynamic flashlight mechanics and puzzle triggers.`,
            image: "assets/images/haunted_house.jpg",
            tags: ["Unity 3D", "C#", "3D Level Design", "Lighting System", "UI / HUD Design", "Player Controller", "Physics"],
            features: [
                "Dynamic Flashlight & Volumetric Fog System",
                "Event-driven jumpscares and suspense audio spatialization",
                "Physics-based object interaction and door mechanics",
                "Custom Player Navigation & Collision Mesh layout"
            ],
            demoAction: "Launch Horror Simulation"
        },
        {
            id: "gamehub",
            title: "GameHub – Gamer Social Platform",
            badge: "Full Stack MERN",
            category: "Web Development",
            engine: "React.js, Node.js, Express, MongoDB",
            shortDesc: "Community platform for gamers to discover trending titles, write reviews, and interact in real-time.",
            description: `A full-stack web application designed for passionate gamers to explore new games, submit verified reviews, and chat with other players in a real-time community feed. Features secure JWT authentication, responsive React UI, RESTful API backend, and MongoDB database.`,
            image: "assets/images/gamehub.jpg",
            tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth", "Tailwind/CSS3"],
            features: [
                "Secure User Authentication & Profile Customization",
                "Game Listing Catalog with ratings and live filtering",
                "Real-time gamer feedback, reviews, and community reactions",
                "RESTful backend architecture with high scalability"
            ],
            demoAction: "Open Web Arcade"
        }
    ],
    skillCategories: {
        gameDev: [
            { name: "Unity Engine (2D & 3D)", level: 92 },
            { name: "Game Mechanics & Systems", level: 90 },
            { name: "Level Design & Lighting", level: 88 },
            { name: "Gameplay Programming (C#)", level: 94 },
            { name: "Player Controllers & Physics", level: 90 },
            { name: "Collision Detection & AI Nav", level: 85 },
            { name: "Sprite Animation & Animator", level: 86 },
            { name: "Game UI (HUD Design)", level: 89 }
        ],
        fullStack: [
            { name: "React.js Frontend", level: 88 },
            { name: "JavaScript (ES6+)", level: 90 },
            { name: "Node.js Server Runtime", level: 85 },
            { name: "Express.js Framework", level: 86 },
            { name: "MongoDB & Mongoose", level: 84 },
            { name: "RESTful API Design", level: 88 },
            { name: "HTML5 & Modern CSS3", level: 92 },
            { name: "Git, GitHub & Postman", level: 90 }
        ]
    },
    certifications: [
        {
            id: "cert-1",
            title: "3D Stealth Game : Haunted House",
            issuer: "Unity",
            map: "gamedev",
            category: "Game Dev",
            icon: "👻",
            date: "Certified",
            desc: "Advanced Unity 3D level design, stealth AI mechanics, patrol routes, lighting, and audio management."
        },
        {
            id: "cert-2",
            title: "C# for Game Development",
            issuer: "Online Certification",
            map: "gamedev",
            category: "Programming",
            icon: "⚡",
            date: "Certified",
            desc: "Object-oriented programming, design patterns, delegates, events, coroutines, and memory optimization in C#."
        },
        {
            id: "cert-3",
            title: "MERN Stack Web Development Fundamentals",
            issuer: "Infosys Springboard",
            map: "fullstack",
            category: "Web Dev",
            icon: "🚀",
            date: "Certified",
            desc: "Full-stack architecture covering React frontend, Express/Node middleware, MongoDB database, and asynchronous operations."
        },
        {
            id: "cert-4",
            title: "RESTful API Development with Node.js & Express",
            issuer: "Infosys Springboard",
            map: "fullstack",
            category: "Backend",
            icon: "🔌",
            date: "Certified",
            desc: "Designing secure, scalable RESTful API endpoints, CRUD operations, authentication, and HTTP status handling."
        }
    ],
    quests: {
        gamedev: [
            { id: "quest-gd-hq", title: "Visit Sathya Game Studios", desc: "Meet Sathya and review Game Dev Dossier", xp: 150, icon: "🏢" },
            { id: "quest-haunted", title: "Explore Haunted House 3D", desc: "Experience the Unity 3D horror game creation", xp: 200, icon: "🏚️" },
            { id: "quest-unity-lab", title: "Infiltrate Unity Engine Lab", desc: "Inspect gameplay physics & controller mechanics", xp: 150, icon: "🎮" },
            { id: "quest-csharp-hub", title: "Enter C# Game Logic Hub", desc: "Review C# scripting, coroutines and level design", xp: 150, icon: "⚡" },
            { id: "quest-gd-edu", title: "Visit KSR Tech Academy", desc: "Check B.Tech IT degree and university background", xp: 150, icon: "🎓" },
            { id: "quest-gd-certs", title: "Unlock Game Dev Honors Vault", desc: "View Unity & C# game certifications", xp: 150, icon: "🏆" }
        ],
        fullstack: [
            { id: "quest-fs-hq", title: "Visit Sathya Web HQ", desc: "Meet Sathya and explore Full-Stack Bio", xp: 150, icon: "🏢" },
            { id: "quest-gamehub", title: "Access GameHub Platform HQ", desc: "Review Gamer Social Platform MERN app", xp: 200, icon: "🕹️" },
            { id: "quest-react-studio", title: "Inspect React Frontend Studio", desc: "Explore responsive UI & state management skills", xp: 150, icon: "🌐" },
            { id: "quest-node-port", title: "Terminal: Node & Express APIs", desc: "Review RESTful backend routing and JWT auth", xp: 150, icon: "🔌" },
            { id: "quest-mongo-vault", title: "Enter MongoDB Cloud Datacenter", desc: "Inspect database schemas and CRUD operations", xp: 150, icon: "🍃" },
            { id: "quest-fs-certs", title: "Unlock Infosys Honors Vault", desc: "View Infosys Springboard MERN & API credentials", xp: 150, icon: "🏆" }
        ]
    }
};
