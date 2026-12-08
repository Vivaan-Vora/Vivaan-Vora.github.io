/* ===========================================================
   SITE CONTENT — edit this file to update the website.
   Every skill name used below must appear in SKILLS (bottom).
   Dates are "YYYY-MM"; use null for "Present".
   =========================================================== */

const PROFILE = {
  name: "Vivaan Vora",
  first: "Vivaan",
  photo: "",               // e.g. "assets/img/headshot.jpg" — leave "" to show initials
  about: [
    "I'm a Robotics Engineering student at UC Santa Cruz who works where hardware meets software. I've built real-time computer vision for tracking rocket flights on a Raspberry Pi, wearable sensor fusion for fall detection, feedback-control simulations, and warehouse navigation agents.",
    "Right now I'm a Robotics & ML Intern at KnowYi Technologies and an undergraduate researcher working on reinforcement learning for autonomous driving and multi-agent AI systems. Outside the lab, I help run Blueprint at UCSC, which builds software for nonprofits, and I'm an Eagle Scout. I'm looking for robotics, embedded, and ML engineering internships."
  ],
  chips: [
    { icon: "bi-geo-alt-fill", text: "Santa Cruz, CA" },
    { icon: "bi-mortarboard-fill", text: "B.S. Robotics Engineering · Jun 2028" }
  ],
  links: {
    email: "vivora@ucsc.edu",
    linkedin: "https://www.linkedin.com/in/vivaan-vora",
    github: "https://github.com/Vivaan-Vora"
  },
  whatIDo: [
    { icon: "bi-cpu", title: "Hardware & Embedded", sub: "Raspberry Pi, STM32, Arduino, PCB & CAD" },
    { icon: "bi-code-slash", title: "Software & ML", sub: "Computer Vision, RL, and AI Agents" },
    { icon: "bi-robot", title: "Robotics", sub: "Controls, Sensing, and Navigation" }
  ]
};

const EDUCATION = [
  {
    degree: "B.S. in Robotics Engineering",
    school: "University of California, Santa Cruz",
    logo: "UCSC",
    dates: "Expected Jun 2028",
    notes: ["Minor in Technology and Information Management"],
    coursework: ["Data Structures & Algorithms", "Computer Systems & Assembly", "Computer Systems & C Programming",
      "Logic Design", "Statics & Mechanics of Materials", "Linear Algebra", "Ordinary Differential Equations",
      "Vector Calculus", "Probability & Statistics", "Discrete Mathematics", "Physics: Mechanics", "Physics: E&M"]
  }
];

const EXPERIENCE = [
  {
    role: "Robotics & ML Intern", org: "KnowYi Technologies Inc", where: "",
    logo: "KY", start: "2026-09", end: null,
    summary: "A Python triage system that tells real hardware faults apart from test-fixture artifacts in power-on failures.",
    skills: ["Python", "Hardware Test & Triage", "Failure Analysis", "Input Validation", "Reproducible Builds"],
    points: [
      "Building a Python triage system that separates hardware faults from test-fixture artifacts in power-on failures.",
      "Hardened the system against adversarial inputs, with reproducible, hash-pinned results across Python versions."
    ]
  },
  {
    role: "Software Engineer Intern", org: "EZRE LLC", where: "Accessibility-focused receipt digitization startup",
    logo: "EZ", start: "2026-06", end: "2026-08",
    summary: "Built accessible payment infrastructure for blind and low-vision users.",
    skills: ["TypeScript", "Square POS API", "REST APIs", "Screen Reader Accessibility", "Payments", "QA & Release Testing"],
    points: [
      "Built core payment pipeline features for an accessibility-focused receipt digitization startup based in Washington, D.C.",
      "Implemented Square POS API integration in TypeScript for itemized receipts and accessible in-app tipping flows at checkout.",
      "Validated VoiceOver and TalkBack screen readers on 3+ device configurations, shipping 10+ UI fixes across 3 release builds."
    ]
  },
  {
    role: "Undergraduate Researcher", org: "AI Explainability and Accountability (AIEA) Lab", where: "UC Santa Cruz",
    logo: "AI", start: "2026-06", end: null,
    summary: "Neural explanations for LLMs, and reinforcement learning agents for autonomous-vehicle perception.",
    skills: ["Reinforcement Learning", "CARLA", "Vista", "Interpretability", "LSTM", "Python"],
    points: [
      "Trained reinforcement learning agents across 4 driving scenarios in 2 high-fidelity simulators, CARLA and Vista.",
      "Compared 2 interpretability methods: compositional explanation generation for LSTM models and Self-Explaining Neural Networks."
    ]
  },
  {
    role: "Robotics Engineering Team Member", org: "BananaBots at UCSC", where: "UC Santa Cruz",
    logo: "BB", start: "2026-03", end: null,
    summary: "Wearable sensing for human activity recognition and fall detection.",
    skills: ["Sensor Fusion", "IMU (Accel / Gyro)", "Random Forest", "scikit-learn", "Python"],
    points: [
      "Built sensor fusion pipelines merging accelerometer and gyroscope streams to classify 6 distinct human activities.",
      "Trained and tuned a Random Forest fall-detection classifier to 97% accuracy on 2,400 labeled wearable sensor samples."
    ]
  },
  {
    role: "Undergraduate Researcher", org: "Tech4Good Lab", where: "UC Santa Cruz",
    logo: "T4G", start: "2026-01", end: null,
    summary: "Multi-agent orchestration and retrieval pipelines for persistent chatbot memory.",
    skills: ["Multi-Agent Systems", "Google ADK", "Gemini", "RAG Pipelines", "Pinecone", "MCP Servers", "Python"],
    points: [
      "Designed multi-agent orchestration across 3 architectures on Google ADK and Gemini (LoopAgent, ParallelAgent, and a custom dual-runner) for persistent chatbot memory.",
      "Built RAG pipelines on Pinecone vector databases with MCP servers, cutting average agent latency 22% across 5 dimensions."
    ]
  },
  {
    role: "Computer Vision Team Member", org: "Rocket Team at UCSC", where: "UC Santa Cruz",
    logo: "RT", start: "2025-08", end: "2025-12",
    summary: "Real-time computer vision for tracking rocket flights on embedded hardware.",
    skills: ["Computer Vision", "Raspberry Pi", "TensorFlow", "scikit-learn", "Python", "Wi-Fi Streaming"],
    points: [
      "Built a real-time computer vision pipeline on Raspberry Pi sustaining 28 FPS flight tracking over Wi-Fi.",
      "Reduced post-flight tracking error 18% by optimizing 2 TensorFlow and scikit-learn tracking models across the season."
    ]
  }
];

const LEADERSHIP = [
  {
    role: "VP of Operations", org: "Blueprint at UCSC", logo: "BP", start: "2026-01", end: null,
    summary: "Facilitated project scoping, sprint coordination, and client communications for 20+ developers across 4 nonprofit projects.",
    skills: ["Project Management", "Agile & Sprints", "Client Communication"]
  },
  {
    role: "Fundraising Chair", org: "Project RISHI at UCSC", logo: "PR", start: "2026-03", end: null,
    summary: "Led fundraising initiatives, coordinating outreach to 30+ donors and tracking finances for rural development projects.",
    skills: ["Fundraising", "Budgeting"]
  },
  {
    role: "Eagle Scout", org: "Boy Scouts of America", logo: "BSA", start: "2017-01", end: "2024-09", label: "Jan 2017 – Sep 2024",
    summary: "Progressed through 5 troop leadership roles over 7 years, leading weekly meetings and contributing 350+ service hours.",
    skills: ["Leadership", "Community Service"]
  }
];

const PROJECTS = [
  {
    id: "routix", year: "2026", tag: "Featured",
    title: "Routix",
    blurb: "A 2D and 3D warehouse navigation simulator that compares classical pathfinding with agents that learn by trial and error.",
    cover: "assets/img/projects/routix-cover.jpg",
    images: ["assets/img/projects/routix-2d-3d.jpg", "assets/img/projects/routix-voxel.jpg", "assets/img/projects/routix-grid.jpg"],
    skills: ["Python", "PyTorch", "Reinforcement Learning", "Path Planning (A*)", "NumPy", "Matplotlib", "Simulation"],
    link: "https://github.com/Vivaan-Vora/Routix",
    body: [
      ["Why", "Navigation is often the biggest failure point in warehouse automation: when paths break because the floor layout changes, throughput drops and people have to step in. Routix lets you check navigation behavior in simulation before deploying it."],
      ["What I built", "• 2D grid and 3D voxel warehouse environments with moving obstacles and difficulty settings\n• Voxel connectivity validation so every generated 3D layout is actually navigable\n• 2D and 3D sensor simulation modules\n• A* route planning alongside Q-learning and DQN agents trained in PyTorch\n• Logging, scoring, failure analysis, and 3 diagnostic tools that benchmark route reliability across layouts"],
      ["Pipeline", "Generate a layout → simulate sensor observations → run planners and/or learning agents → log reward, stability, and failure metrics → analyze with plots, leaderboards, and diagnostics reports."]
    ]
  },
  {
    id: "fixitlens", year: "2026", tag: "Hackathon",
    title: "Fix-it Lens",
    blurb: "A hackathon app that turns a phone camera into a repair technician: snap a broken item and get the likely fault, safety warnings, a repair-or-replace verdict, and step-by-step fix instructions.",
    cover: "assets/img/projects/fixitlens-ui.jpg",
    images: ["assets/img/projects/fixitlens-ui.jpg"],
    skills: ["Python", "FastAPI", "Gemma", "Gemini", "Computer Vision", "REST APIs", "JavaScript", "HTML / CSS"],
    link: "https://github.com/Vivaan-Vora/Fix-It-Lens",
    body: [
      ["Why", "Lots of household items end up in landfills because people don't know what broke, whether it's worth fixing, or how to start. Fix-it Lens is meant to close that repair-confidence gap."],
      ["What it does", "• Photo in, diagnosis out: Gemma 4 inspects the picture plus an optional description and identifies the item, its parts, and the most likely fault with a confidence level\n• Safety-first triage: mains voltage, capacitors, lithium batteries, gas, and heating elements force a caution or danger rating, and the first step is always a safety step\n• Repair-or-replace verdict with rough DIY vs. replacement cost\n• Step-by-step checklist, plus a shopping list of tools and materials with specific store search terms, and tutorial/guide search links"],
      ["What I built", "• Wrote the first version of the app: a FastAPI backend that sends the image and text to Gemma 4 through the Gemini API and returns structured JSON\n• Designed the response schema and system prompt (diagnosis, steps, costs, safety rules, clarifying questions) and added robust JSON parsing\n• Built the shopping list and item-name features, plus early UI work on the single-page vanilla-JS frontend"],
      ["Stack", "Gemma 4 (gemma-4-26b-a4b-it) via the Gemini API, multimodal image + text · FastAPI · Python · vanilla JavaScript, HTML, CSS. Built with a team during a hackathon."]
    ]
  },
  {
    id: "pid", year: "2026",
    title: "PID Inverted Pendulum",
    blurb: "A hand-built PID controller that balances a nonlinear cart-pole and recovers from disturbances in real time.",
    cover: "assets/img/projects/pid-stable.jpg",
    images: ["assets/img/projects/pid-stable.jpg", "assets/img/projects/pid-unstable.jpg"],
    skills: ["Python", "Control Systems", "PID Tuning", "Numerical Methods (RK4)", "NumPy", "Pygame", "Matplotlib", "Simulation"],
    link: "https://github.com/Vivaan-Vora/PID-Inverted-Pendulum-Simulation",
    stats: [["0.14 s", "recovery time"], ["16.64%", "overshoot"], ["0.0028°", "steady-state error"]],
    body: [
      ["Overview", "The inverted pendulum on a cart is a classic unstable, nonlinear control problem. The pendulum starts at a random angle and my PID controller drives it to a stable upright position, then recovers from a force impulse injected mid-run."],
      ["What I built", "• A nonlinear physics engine with RK4 and Euler integration\n• A PID controller written from scratch (no control libraries) with output clamping, anti-windup, and derivative filtering\n• Real-time Pygame animation plus a live Matplotlib dashboard of angle, rate, control effort, and error\n• Slider-based gain tuning (Kp, Ki, Kd) while the simulation runs\n• Automatic step-response metrics and CSV/JSON logging for every run"],
      ["Results", "With the stable configuration, the controller recovers from the disturbance in 0.14 s with 16.64% overshoot and 0.0028° steady-state error. A deliberately mis-tuned configuration is included for comparison and shows the pendulum losing balance."]
    ]
  },
  {
    id: "cradle", year: "2026",
    title: "65DegreeCradle",
    blurb: "A parametric phone cradle designed in Onshape for FDM printing, with a fixed 65° viewing angle and built-in cable routing.",
    cover: "assets/img/projects/cradle-iso.jpg",
    images: ["assets/img/projects/cradle-iso.jpg", "assets/img/projects/cradle-front.jpg"],
    skills: ["Onshape", "Parametric CAD", "3D Printing", "Design for Manufacturing"],
    link: "https://github.com/Vivaan-Vora/cad-proj",
    body: [
      ["Overview", "A single-part desk cradle designed around three priorities: stable support under the phone's weight, usable cable routing while charging, and geometry that prints cleanly."],
      ["Engineering notes", "• Fully parametric: slot width, stand angle, base depth, and fillet radius are named variables, so changes carry through every feature\n• Fully constrained sketches before any 3D features, to avoid rebuild errors\n• A 20 × 14 mm cable channel sized to pass a standard charging connector\n• 3 mm fillets on external edges for better FDM surface quality and less stress concentration\n• An 80 mm deep, 12 mm tall base to resist tipping"],
      ["Takeaway", "Small dimensional changes, like slot depth or cutout width, have an outsized effect on usability, so they should be tested early."]
    ]
  },
  {
    id: "fall", year: "2026", org: "BananaBots at UCSC",
    title: "Wearable Fall Detection",
    blurb: "Sensor fusion of accelerometer and gyroscope data that classifies 6 activities and detects falls with 97% accuracy.",
    cover: "assets/img/projects/fall-cover.jpg",
    images: [],
    skills: ["Sensor Fusion", "IMU (Accel / Gyro)", "Random Forest", "scikit-learn", "Python"],
    stats: [["97%", "fall-detection accuracy"], ["2,400", "labeled samples"], ["6", "activity classes"]],
    body: [
      ["Overview", "With BananaBots at UCSC, I'm working on wearable sensing that recognizes what a person is doing and detects when they fall."],
      ["What I built", "• Sensor fusion pipelines that merge accelerometer and gyroscope streams to classify 6 distinct human activities\n• A Random Forest fall-detection classifier, trained and tuned on 2,400 labeled wearable sensor samples, that reaches 97% accuracy"]
    ]
  },
  {
    id: "rocket", year: "2025", org: "Rocket Team at UCSC",
    title: "Rocket Flight Tracking",
    blurb: "A real-time computer vision pipeline on a Raspberry Pi that tracks rocket flights at 28 FPS over Wi-Fi.",
    cover: "assets/img/projects/rocket-cover.jpg",
    images: [],
    skills: ["Computer Vision", "Raspberry Pi", "TensorFlow", "scikit-learn", "Python", "Wi-Fi Streaming"],
    stats: [["28 FPS", "real-time tracking"], ["−18%", "post-flight tracking error"]],
    body: [
      ["Overview", "On the UCSC Rocket Team's computer vision subteam, I worked on tracking the rocket in flight with a camera system running on embedded hardware."],
      ["What I built", "• A real-time computer vision pipeline on a Raspberry Pi that sustains 28 FPS flight tracking and streams over Wi-Fi\n• Optimized 2 tracking models (TensorFlow and scikit-learn) over the season, cutting post-flight tracking error by 18%"]
    ]
  },
  {
    id: "mammoly",
    title: "Mammoly",
    blurb: "A breast cancer risk assessment platform with a bias audit dashboard that shows how the model performs across demographic groups.",
    cover: "assets/img/projects/mammoly-cover.jpg",
    images: [],
    skills: ["Python", "scikit-learn", "Logistic Regression", "Random Forest", "Streamlit", "NumPy", "ML Fairness"],
    stats: [["91%", "validation accuracy"], ["1,800+", "clinical records"]],
    body: [
      ["Overview", "Mammoly is a breast cancer risk assessment platform that weighs fairness alongside accuracy."],
      ["What I built", "• Logistic Regression and Random Forest models trained on 1,800+ clinical records, reaching 91% validation accuracy\n• A Streamlit front end for running risk assessments\n• A bias audit dashboard that surfaces model disparities across demographic subgroups"]
    ]
  }
];

/* Interest areas: each lists the project ids and experience/leadership orgs that relate to it */
const INTERESTS = [
  { icon: "bi-robot", title: "Robotics & Controls", projects: ["pid", "routix", "fall"], roles: ["KnowYi Technologies Inc", "BananaBots at UCSC"] },
  { icon: "bi-camera-video", title: "Computer Vision", projects: ["rocket"], roles: ["Rocket Team at UCSC"] },
  { icon: "bi-diagram-3", title: "Reinforcement Learning", projects: ["routix"], roles: ["AI Explainability and Accountability (AIEA) Lab"] },
  { icon: "bi-stars", title: "AI Agents & LLMs", projects: ["fixitlens"], roles: ["Tech4Good Lab", "AI Explainability and Accountability (AIEA) Lab"] },
  { icon: "bi-heart-pulse", title: "Health & Assistive Tech", projects: ["mammoly", "fall"], roles: ["EZRE LLC"] },
  { icon: "bi-rocket-takeoff", title: "Aerospace", projects: ["rocket"], roles: ["Rocket Team at UCSC"] },
  { icon: "bi-box", title: "CAD & Product Design", projects: ["cradle"], roles: [] },
  { icon: "bi-people", title: "Community & Leadership", projects: [], roles: ["Blueprint at UCSC", "Project RISHI at UCSC", "Boy Scouts of America"] }
];

/* Skill → discipline. Disciplines and their colors are in DISCIPLINES. */
const DISCIPLINES = {
  hardware: { name: "Hardware & CAD", color: "#e8743b" },
  software: { name: "Software", color: "#3b82f6" },
  ml:       { name: "ML / AI", color: "#9b5de5" },
  robotics: { name: "Robotics & Controls", color: "#d99a00" },
  other:    { name: "Leadership & Process", color: "#64748b" }
};

const SKILLS = {
  hardware: ["PCB / Board-Level Design", "SolidWorks", "Fusion 360", "AutoCAD", "Onshape", "Parametric CAD", "STM32",
    "Arduino", "Raspberry Pi", "3D Printing", "Design for Manufacturing", "Verilog", "Wi-Fi Streaming", "Hardware Test & Triage", "Failure Analysis"],
  software: ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "MATLAB", "SQL", "HTML / CSS", "Perl", "React",
    "FastAPI", "Flask", "Streamlit", "REST APIs", "Square POS API", "Payments", "Firebase", "Docker", "Git",
    "NumPy", "Matplotlib", "Pygame", "Input Validation", "Reproducible Builds", "Screen Reader Accessibility", "Claude Code", "Cursor"],
  ml: ["PyTorch", "TensorFlow", "OpenCV", "scikit-learn", "Computer Vision", "Reinforcement Learning", "CARLA", "Vista",
    "Interpretability", "LSTM", "Random Forest", "Logistic Regression", "ML Fairness", "RAG Pipelines", "Pinecone",
    "Multi-Agent Systems", "Google ADK", "Gemini", "Gemma", "MCP Servers"],
  robotics: ["Control Systems", "PID Tuning", "Simulink", "Sensor Fusion", "IMU (Accel / Gyro)", "Path Planning (A*)",
    "Simulation", "Numerical Methods (RK4)"],
  other: ["Project Management", "Agile & Sprints", "Client Communication", "QA & Release Testing", "Fundraising",
    "Budgeting", "Leadership", "Community Service"]
};

/* Sub-branches for the skill graph: discipline → group → skills.
   Every skill in SKILLS should appear in exactly one group. */
const SKILL_GROUPS = {
  hardware: {
    "CAD & Fabrication": ["SolidWorks", "Fusion 360", "AutoCAD", "Onshape", "Parametric CAD", "3D Printing", "Design for Manufacturing"],
    "Embedded & Boards": ["PCB / Board-Level Design", "STM32", "Arduino", "Raspberry Pi", "Verilog", "Wi-Fi Streaming"],
    "Test & Debug": ["Hardware Test & Triage", "Failure Analysis"]
  },
  software: {
    "Languages": ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "MATLAB", "SQL", "HTML / CSS", "Perl"],
    "Web & APIs": ["React", "FastAPI", "Flask", "Streamlit", "REST APIs", "Square POS API", "Payments", "Firebase", "Screen Reader Accessibility"],
    "Data & Graphics": ["NumPy", "Matplotlib", "Pygame"],
    "Tooling & Quality": ["Docker", "Git", "Input Validation", "Reproducible Builds", "Claude Code", "Cursor"]
  },
  ml: {
    "Frameworks": ["PyTorch", "TensorFlow", "OpenCV", "scikit-learn"],
    "Vision & RL": ["Computer Vision", "Reinforcement Learning", "CARLA", "Vista", "Interpretability"],
    "Classical ML": ["LSTM", "Random Forest", "Logistic Regression", "ML Fairness"],
    "LLMs & Agents": ["RAG Pipelines", "Pinecone", "Multi-Agent Systems", "Google ADK", "Gemini", "Gemma", "MCP Servers"]
  },
  robotics: {
    "Controls": ["Control Systems", "PID Tuning", "Simulink"],
    "Sensing": ["Sensor Fusion", "IMU (Accel / Gyro)"],
    "Planning & Sim": ["Path Planning (A*)", "Simulation", "Numerical Methods (RK4)"]
  },
  other: {
    "Teams & Delivery": ["Project Management", "Agile & Sprints", "Client Communication", "QA & Release Testing"],
    "Leadership & Service": ["Fundraising", "Budgeting", "Leadership", "Community Service"]
  }
};
