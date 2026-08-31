export const projectsData = [
  {
    id: "ecommerce-shopping-system",
    number: "01",
    title: "E-Commerce Shopping System",
    category: "Full-Stack Software Architecture",
    badge: "Enterprise Architecture",
    modelType: "ecommerce",
    accentColor: "#00f0ff",
    tagline: "Modern 3-Tier Multi-Database E-Commerce Platform",
    description: "An e-commerce shopping system inspired by modern online shopping platforms, featuring product search, user login, shopping cart, payment workflow, and database management for users, products, and orders.",
    extendedDescription: "Architected around a robust three-tier model ensuring clear separation between the presentation tier, business logic layer, and database management subsystem. Engineered schema integrity for concurrent shopping carts, order state machines, and catalog indexing.",
    features: [
      "Product Search & Catalog Filtering",
      "Secure User Authentication & Session Login",
      "Persistent Real-Time Shopping Cart",
      "End-to-End Payment Workflow Simulation",
      "Relational User Profile Database",
      "Categorized Product Database Management",
      "Transactional Order History Database",
      "Robust Three-Tier Architectural Decoupling"
    ],
    architectureLayers: [
      { name: "Presentation Tier", detail: "Interactive UI for catalog browsing, cart operations & checkout" },
      { name: "Application Logic Tier", detail: "Authentication validation, cart pricing rules & payment flow" },
      { name: "Data Tier", detail: "Normalized SQL tables for Users, Products, CartItems & Orders" }
    ],
    techStack: ["Three-Tier Architecture", "SQL Database", "DBMS", "Authentication", "Full-Stack Design"],
    highlights: "Designed complete data flow for e-commerce transactions handling user sessions, order states, and inventory synchronization.",
    status: "Completed Academic Project"
  },
  {
    id: "glucose-monitoring-system",
    number: "02",
    title: "Glucose Monitoring System",
    category: "Sensors & Embedded Health Tech",
    badge: "Hardware & Biosignals",
    modelType: "sensor",
    accentColor: "#10b981",
    tagline: "Optical Sensor-Based Health Telemetry System",
    description: "An electronics project based on the MAX30105 sensor for sensor-based health monitoring. The project explores physiological signal measurement, sensor integration, and real-world health-monitoring applications.",
    extendedDescription: "Utilizes the high-sensitivity MAX30105 optical sensor module to measure photoplethysmography (PPG) absorption levels across dual light wavelengths. Focuses on noise reduction, analog-to-digital signal conversion, and real-time biometric telemetry transmission.",
    features: [
      "MAX30105 Optical Biosensing Module",
      "I2C Serial Communication Protocol",
      "Dual-Wavelength (Red & IR) Optical Absorption Analysis",
      "Real-Time Waveform & Signal Acquisition",
      "Digital Filtering for Ambient Noise Reduction",
      "Hardware-to-Microcontroller Interface",
      "Telemetry Data Logging for Health Applications"
    ],
    architectureLayers: [
      { name: "Sensor Layer", detail: "MAX30105 optical sensor reading photodiode reflectance" },
      { name: "Signal Processing", detail: "I2C packet parsing, thresholding & baseline leveling" },
      { name: "Application Layer", detail: "Waveform visualization & physiological telemetry logging" }
    ],
    techStack: ["MAX30105 Sensor", "I2C Protocol", "Biosignal Processing", "Hardware Integration", "Embedded Systems"],
    highlights: "Engineered sensor data acquisition pipeline interfacing hardware photodiodes with digital signal visualization.",
    status: "Completed Hardware Project"
  },
  {
    id: "ai-voice-assistant",
    number: "03",
    title: "AI Voice Assistant",
    category: "Artificial Intelligence & NLP",
    badge: "AI & Speech Automation",
    modelType: "voice",
    accentColor: "#8b5cf6",
    tagline: "Intelligent Speech-Driven Desktop Automation Engine",
    description: "A Python-based AI voice assistant project focused on voice interaction, speech recognition, automated responses, and AI-assisted user interaction.",
    extendedDescription: "Developed to bridge voice input with automated system execution. Incorporates speech-to-text acoustic model pipelines, natural language keyword matching, automated system control routines, and low-latency synthesized voice feedback.",
    features: [
      "Speech-to-Text Audio Stream Processing",
      "Natural Language Intent Parsing",
      "Automated Desktop & Web Task Execution",
      "Low-Latency Text-to-Speech (TTS) Response Engine",
      "System Command Dispatcher (Files, Applications, Info)",
      "Continuous Listening & Wake-Word Detection",
      "Modular Action Handler Architecture"
    ],
    architectureLayers: [
      { name: "Acoustic / Speech Input", detail: "Microphone capture and spectral feature transcription" },
      { name: "NLP Engine", detail: "Pattern matching, entity extraction & command classification" },
      { name: "Action & TTS Synthesis", detail: "Task execution dispatcher with verbal feedback" }
    ],
    techStack: ["Python", "Speech Recognition", "Audio Processing", "Text-to-Speech", "Task Automation"],
    highlights: "Created an extensible voice interaction architecture capable of parsing spoken commands and executing multi-step desktop tasks.",
    status: "Completed Software Project"
  },
  {
    id: "car-racing-game",
    number: "04",
    title: "Car Racing Game",
    category: "Interactive Game Engineering",
    badge: "Game Loop & 2D Physics",
    modelType: "racing",
    accentColor: "#ec4899",
    tagline: "Event-Driven Real-Time 2D Arcade Racing Engine",
    description: "A basic car racing game developed as a programming project, featuring gameplay controls, scoring, menus, and interactive racing mechanics.",
    extendedDescription: "Built from the ground up utilizing Python and Pygame. Implements a structured 60 FPS tick cycle, bounding-box collision detection algorithms, progressive obstacle speed scaling, dynamic scoring counters, and responsive keyboard controls.",
    features: [
      "Fixed Time-Step 60 FPS Game Loop",
      "Real-Time AABB Bounding Box Collision Detection",
      "Dynamic Speed Scaling & Procedural Obstacles",
      "Score Tracking & Session High-Score Persistence",
      "Interactive Start, Pause & Game-Over Menus",
      "Responsive Multi-Key Keyboard Controls",
      "Custom Pixel & Sprite Rendering Engine"
    ],
    architectureLayers: [
      { name: "Input & Event Manager", detail: "Non-blocking event listener for keystrokes & state toggles" },
      { name: "Physics & Collision Engine", detail: "Frame velocity calculations and intersecting bounds detection" },
      { name: "Render Surface", detail: "Double-buffered screen blitting with HUD telemetry overlay" }
    ],
    techStack: ["Python", "Pygame", "2D Physics", "Collision Algorithms", "Game Architecture"],
    highlights: "Engineered responsive real-time game state management with smooth animation physics and zero input lag.",
    status: "Completed Programming Project"
  }
];
