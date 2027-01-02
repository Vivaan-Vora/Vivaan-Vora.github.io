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
    "I'm a Robotics Engineering student at UC Santa Cruz, minoring in Technology and Information Management. I like the point where code meets the physical world: getting a camera to understand what it sees, a controller to keep something balanced, or a robot to find its way through a space.",
    "Currently, I'm a Robotics & ML Intern at KnowYi Technologies, building a Python diagnosis system that separates real hardware faults from test-fixture problems when controllers fail to power on. Last summer, I was a Software Engineer Intern at EZRE, building accessible payment features for blind and low-vision users.",
    "Outside of engineering, I play basketball, table tennis, and badminton. Also, I have a creative side: photography, art, drawing, and design.",
  ],
  chips: [
    { icon: "bi-geo-alt-fill", text: "Santa Cruz, CA" },
    { icon: "bi-mortarboard-fill", text: "B.S. Robotics Engineering" }
  ],
  links: {
    email: "vivora@ucsc.edu",
    linkedin: "https://www.linkedin.com/in/vivaan-vora",
    github: "https://github.com/Vivaan-Vora"
  },
  whatIDo: [
    { icon: "bi-cpu", title: "Hardware & Embedded", sub: "Raspberry Pi, STM32, Arduino, PCB design, CAD" },
    { icon: "bi-code-slash", title: "Software & ML", sub: "Computer vision, reinforcement learning, AI agents" },
    { icon: "bi-robot", title: "Robotics", sub: "Controls, sensing, navigation" }
  ]
};

const EDUCATION = [
  {
    degree: "B.S. in Robotics Engineering",
    school: "University of California, Santa Cruz",
    logo: "UCSC",
    notes: ["Minor in Technology and Information Management"],
    coursework: [
      { group: "Math", courses: [["MATH 19A", "Calculus I", "https://catalog.ucsc.edu/en/current/general-catalog/courses/math-mathematics/lower-division/math-19a"], ["MATH 19B", "Calculus II", "https://catalog.ucsc.edu/en/current/general-catalog/courses/math-mathematics/lower-division/math-19b"], ["MATH 23A", "Vector Calculus", "https://catalog.ucsc.edu/en/current/general-catalog/courses/math-mathematics/lower-division/math-23a"], ["AM 10", "Linear Algebra for Engineers", "https://catalog.ucsc.edu/en/current/general-catalog/courses/am-applied-mathematics/lower-division/am-10"], ["AM 20", "Ordinary Differential Equations for Engineers", "https://catalog.ucsc.edu/en/current/general-catalog/courses/am-applied-mathematics/lower-division/am-20"], ["CSE 107", "Probability and Statistics for Engineers", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/upper-division/cse-107"]] },
      { group: "Physics", courses: [["PHYS 5A", "Introduction to Physics I (Mechanics) + Lab", "https://catalog.ucsc.edu/en/current/general-catalog/courses/phys-physics/lower-division/phys-5a"], ["PHYS 5C", "Introduction to Physics III (E&M) + Lab", "https://catalog.ucsc.edu/en/current/general-catalog/courses/phys-physics/lower-division/phys-5c"]] },
      { group: "Tech & Info Mgmt", courses: [["TIM 50", "Business Information Systems", "https://catalog.ucsc.edu/en/current/general-catalog/courses/tim-technology-information-management/lower-division/tim-50"], ["TIM 80C", "Starting a New Technology Company", "https://catalog.ucsc.edu/en/current/general-catalog/courses/tim-technology-information-management/lower-division/tim-80c"], ["TIM 170", "Management of Technology Seminar", "https://catalog.ucsc.edu/en/current/general-catalog/courses/tim-technology-information-management/upper-division/tim-170"], ["TIM 172A", "Introduction to Management of Technology I", "https://catalog.ucsc.edu/en/current/general-catalog/courses/tim-technology-information-management/upper-division/tim-172a"], ["TIM 172B", "Introduction to Management of Technology II", "https://catalog.ucsc.edu/en/current/general-catalog/courses/tim-technology-information-management/upper-division/tim-172b"]] },
      { group: "CS / CE / Robotics", courses: [["CSE 12", "Computer Systems and Assembly Language", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/lower-division/cse-12"], ["ECE 13", "Computer Systems and C Programming", "https://catalog.ucsc.edu/en/current/general-catalog/courses/ece-electrical-and-computer-engineering/lower-division/ece-13"], ["CSE 16", "Applied Discrete Mathematics", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/lower-division/cse-16"], ["CSE 20", "Beginning Programming in Python", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/lower-division/cse-20"], ["CSE 30", "Programming Abstractions: Python", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/lower-division/cse-30"], ["CSE 40", "Machine Learning Basics: Data Analysis and Empirical Methods", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/lower-division/cse-40"], ["CSE 100", "Logic Design + Lab", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/upper-division/cse-100"], ["ECE 101", "Introduction to Electronic Circuits + Lab", "https://catalog.ucsc.edu/en/current/general-catalog/courses/ece-electrical-and-computer-engineering/upper-division/ece-101"], ["CSE 101", "Data Structures and Algorithms", "https://catalog.ucsc.edu/en/current/general-catalog/courses/cse-computer-science-and-engineering/upper-division/cse-101"], ["ECE 121", "Microcontroller System Design", "https://catalog.ucsc.edu/en/current/general-catalog/courses/ece-electrical-and-computer-engineering/upper-division/ece-121"]] }
    ]
  }
];

/* type "work" → Professional Experience, "research" → Research, "club" → Clubs, "lead" → Leadership */
const EXPERIENCE = [
  {
    role: "Robotics & ML Intern", org: "KnowYi Technologies Inc", url: "https://www.knowyi.tech/", type: "work", where: "",
    logo: "KY", start: "2026-09", end: null,
    summary: "A Python diagnosis system that separates real hardware faults from test-fixture problems in controller power-on failures.",
    skills: ["Python", "Git / GitHub"],
    points: [
      "Built a rules-based Python engine that sorts power-on failures into hardware faults or test-fixture issues.",
      "Hardened input handling: a 24-case edge suite went from 9 crashes to passing, with 0 crashes on 6,000 bad inputs.",
      "Made results identical on Python 3.9 to 3.13 and pinned every run to a commit and file hash for exact reruns."
    ]
  },
  {
    role: "Software Engineer Intern", org: "EZRE LLC", url: "https://ezre.app/", type: "work", where: "",
    logo: "EZ", start: "2026-06", end: "2026-08",
    summary: "Accessible payment features for blind and low-vision users.",
    skills: ["TypeScript", "REST APIs"],
    points: [
      "Built core payment pipeline features for an accessibility-focused receipt startup based in Washington, D.C.",
      "Integrated the Square POS API in TypeScript for itemized receipts and accessible in-app tipping at checkout.",
      "Tested VoiceOver and TalkBack on 3+ device configurations and shipped 10+ UI fixes across 3 release builds."
    ]
  },
  {
    role: "Undergraduate Researcher", org: "AI Explainability and Accountability Lab at UCSC", url: "https://aiea-lab.github.io/", type: "research", where: "",
    logo: "AI", start: "2026-06", end: null,
    summary: "Interpretability and reinforcement learning for autonomous-vehicle perception.",
    skills: ["Reinforcement Learning", "CARLA", "Python"],
    points: [
      "Trained reinforcement learning agents across 4 driving scenarios in two simulators, CARLA and Vista.",
      "Compared two interpretability methods: compositional explanations for LSTM models and Self-Explaining Neural Networks."
    ]
  },
  {
    role: "Undergraduate Researcher", org: "Tech4Good Lab at UCSC", url: "https://lab.tech4good.dev/", type: "research", where: "",
    logo: "T4G", start: "2026-01", end: null,
    summary: "Multi-agent orchestration and retrieval for persistent chatbot memory.",
    skills: ["Multi-Agent Systems", "RAG Pipelines", "Python"],
    points: [
      "Designed multi-agent orchestration across 3 architectures on Google ADK and Gemini (LoopAgent, ParallelAgent, and a custom dual-runner).",
      "Built RAG pipelines on Pinecone with MCP servers, cutting average agent latency 22% across 5 dimensions."
    ]
  },
  {
    role: "Robotics Engineering Team Member", org: "BananaBots at UCSC", type: "club", where: "",
    logo: "BB", start: "2026-03", end: null,
    summary: "Wearable fall detection, plus a computer vision pipeline for the Tactile Maps project.",
    skills: ["Sensor Fusion", "Computer Vision", "scikit-learn", "Python", "Git / GitHub"],
    points: [
      "Built sensor fusion pipelines that merge accelerometer and gyroscope streams to classify 6 human activities.",
      "Trained and tuned a Random Forest fall-detection classifier to 97% accuracy on 2,400 labeled samples.",
      "Tactile Maps: built a pipeline that registers the map page, tracks fingertip coordinates, and computes dwell times across 200+ recorded sessions.",
      "Tactile Maps: contributed 16 of 43 commits (Aug to Nov 2026) to a 20-file Python codebase, including architecture documentation and a documented end-to-end run script."
    ]
  },
  {
    role: "Computer Vision Team Member", org: "Rocket Team at UCSC", url: "https://ucscrocketry.notion.site/Welcome-to-Rocket-Team-642c9f4d84e74aadac622801182ef5b8", type: "club", where: "",
    logo: "RT", start: "2025-08", end: "2025-12",
    summary: "Real-time computer vision for tracking rocket flights on embedded hardware.",
    skills: ["Computer Vision", "Raspberry Pi", "TensorFlow", "scikit-learn", "Python"],
    points: [
      "Built a real-time pipeline on a Raspberry Pi that tracks flights at 28 FPS and streams over Wi-Fi.",
      "Reduced post-flight tracking error 18% by optimizing 2 TensorFlow and scikit-learn models over the season."
    ]
  },
  {
    role: "VP of Operations", org: "Blueprint at UCSC", url: "https://ucscblueprint.org/", type: "lead", where: "",
    logo: "BP", start: "2026-01", end: null,
    summary: "Run operations for a student club that builds software for nonprofits.",
    skills: [],
    points: [
      "Lead project scoping, sprint coordination, and client communication for 20+ developers across 4 nonprofit projects."
    ]
  }
];

const LEADERSHIP = [
  {
    role: "Fundraising Chair", org: "Project RISHI Chapter at UCSC", url: "https://www.projectrishi.org/", logo: "PR", start: "2026-03", end: null,
    summary: "Lead fundraising outreach to 30+ donors and track finances for rural development projects.",
    points: ["Lead fundraising outreach to 30+ donors.", "Track finances for rural development projects."],
    skills: []
  },
  {
    role: "Eagle Scout", org: "Boy Scouts of America", logo: "BSA", start: "2017-01", end: "2024-09", label: "Jan 2017 – Sep 2024",
    summary: "Held 5 troop leadership roles over 7 years, led weekly meetings, and contributed 350+ service hours.",
    points: ["Held 5 troop leadership roles over 7 years.", "Led weekly troop meetings.", "Contributed 350+ service hours."],
    skills: []
  }
];

const PROJECTS = [
  {
    id: "routix", year: "2026", tag: "Featured",
    title: "Routix",
    blurb: "Warehouse navigation simulator that benchmarks A* planning against reinforcement learning agents on 2D grids and 3D voxel maps.",
    cover: "assets/img/projects/routix-cover.jpg?v=2",
    images: ["assets/img/projects/routix-2d-3d.jpg", "assets/img/projects/routix-voxel.jpg", "assets/img/projects/routix-grid.jpg"],
    skills: ["Python", "PyTorch", "Reinforcement Learning", "Path Planning", "NumPy"],
    link: "https://github.com/Vivaan-Vora/Routix",
    body: [
      ["Problem", "Warehouse robots fail when the floor layout changes, which cuts throughput and forces manual fixes. Teams need to test navigation in simulation before deploying it."],
      ["What I built", "• 2D grid and 3D voxel environments with moving obstacles and adjustable difficulty\n• Connectivity checks so every generated 3D layout is solvable\n• 2D and 3D sensor simulation\n• A* planners alongside Q-learning and DQN agents\n• Logging, scoring, leaderboards, and failure diagnostics"],
      ["Result", "One pipeline that generates a layout, runs every planner and agent on it, and reports reward, stability, and failure cases side by side."]
    ]
  },
  {
    id: "fixitlens", year: "2026",
    title: "Fix-it Lens",
    blurb: "Phone-camera repair assistant: snap a broken item and get the fault, safety warnings, a repair-or-replace verdict, and fix steps.",
    cover: "assets/img/projects/fixitlens-cover.jpg",
    images: ["assets/img/projects/fixitlens-ui.jpg"],
    skills: ["Python", "FastAPI", "Computer Vision", "REST APIs", "JavaScript"],
    link: "https://github.com/Vivaan-Vora/Fix-it-Lens",
    body: [
      ["Problem", "Fixable household items end up in landfills because people don't know what broke, whether it's worth fixing, or where to start."],
      ["What I built", "• A FastAPI backend that sends the photo and description to Gemma 4 and returns structured JSON\n• The response schema and system prompt: diagnosis, hazards, costs, and steps\n• Safety-first triage that flags mains voltage, swollen batteries, and structural risks before any repair\n• A repair-or-replace verdict comparing DIY cost against replacement\n• A single-page UI with a step checklist that works from a phone camera"],
      ["Result", "Photo in, repair plan out in one request, usable on any phone browser."]
    ]
  },
  {
    id: "pid", year: "2026",
    title: "PID Inverted Pendulum",
    blurb: "From-scratch PID controller that balances a nonlinear cart-pole and recovers from a mid-run push in 0.14 s.",
    cover: "assets/img/projects/pid-cover.jpg",
    images: ["assets/img/projects/pid-stable.jpg", "assets/img/projects/pid-unstable.jpg"],
    skills: ["Python", "Control Systems", "NumPy"],
    link: "https://github.com/Vivaan-Vora/PID-Inverted-Pendulum-Simulation",
    stats: [["0.14 s", "recovery time"], ["16.64%", "overshoot"], ["0.0028°", "steady-state error"]],
    body: [
      ["Problem", "An inverted pendulum on a cart is unstable and nonlinear: without active control it falls over in under a second."],
      ["What I built", "• A nonlinear physics engine with RK4 and Euler integration\n• A PID controller with no control libraries, including anti-windup and derivative filtering\n• Real-time Pygame animation and a live Matplotlib signal dashboard\n• Slider gain tuning and force-impulse injection during a run\n• CSV logs and JSON performance metrics for every run"],
      ["Result", "Recovers from a disturbance in 0.14 s with 16.64% overshoot and 0.0028° steady-state error. A mis-tuned configuration is included to show it losing balance."]
    ]
  },
  {
    id: "ros2", year: "2026",
    title: "ROS2 Sensor Fusion & Control",
    blurb: "ROS2 stack for a differential-drive robot that fuses IMU and wheel odometry into one pose and drives toward a goal.",
    cover: "assets/img/projects/ros2-cover.jpg",
    images: ["assets/img/projects/ros2-topic-graph.jpg"],
    skills: ["ROS2", "Gazebo", "C++", "Python", "Sensor Fusion", "Control Systems"],
    body: [
      ["Problem", "Wheel odometry drifts and IMU heading is noisy. Neither one alone gives a robot a pose it can trust."],
      ["What I built", "• A C++ fusion node with a complementary filter that blends IMU heading with wheel odometry\n• A confidence score on every pose estimate, based on sensor freshness\n• A C++ proportional controller that turns distance and heading error into drive commands\n• One launch file that starts every node with a Gazebo world"],
      ["Result", "A modular ROS2 Humble package where gains, filter weights, speed limits, and noise levels are tuned from one YAML file, with no code changes."]
    ]
  },
  {
    id: "avoidance", year: "2026",
    title: "Visual Obstacle Avoidance",
    blurb: "Camera-only pipeline that detects obstacles with a pretrained PyTorch model and turns each frame into go, turn, or stop.",
    cover: "assets/img/projects/avoidance-cover.jpg?v=2",
    images: ["assets/img/projects/avoidance-turn.jpg", "assets/img/projects/avoidance-stop.jpg"],
    skills: ["Python", "PyTorch", "OpenCV", "Computer Vision", "NumPy"],
    link: "https://github.com/Vivaan-Vora/Visual-Obstacle-Avoidance",
    body: [
      ["Problem", "Small robots often have a camera but no depth sensor, and still need to decide when to steer or stop."],
      ["What I built", "• Two interchangeable pretrained detectors: SSDLite (torchvision) and YOLOv5s\n• A planner that treats bigger boxes as closer, stops for center-corridor obstacles, and steers away from side ones\n• A live overlay showing detections and the steering command\n• Unit tests that feed fake boxes into the planner without a camera or model"],
      ["Result", "Real-time steering decisions from a laptop webcam, plus a reproducible synthetic demo that runs the same decision code."]
    ]
  },
  {
    id: "tabs", year: "2026",
    title: "Browser Tab Ecosystem",
    blurb: "Local-only ML pipeline that clusters browser history into tab species and flags revisit loops, abandoned chains, and focus.",
    cover: "assets/img/projects/tabs-cover.jpg",
    images: [],
    skills: ["Python", "scikit-learn", "NumPy"],
    link: "https://github.com/Vivaan-Vora/Browser-Tab-Ecosystem",
    body: [
      ["Problem", "Browser history shows where your time goes, but raw URLs are unreadable, and uploading them anywhere is a privacy risk."],
      ["What I built", "• Extractors for Chrome and Firefox history that read a copy and never upload anything\n• TF-IDF features on domains and titles, clustered with KMeans (silhouette-picked K) and compared against DBSCAN\n• A transition graph with DFS loop detection and abandoned-chain flags\n• Ranked insights, a 0–100 tab-health score, and a Streamlit dashboard\n• Synthetic 60-day history and a pytest suite so anyone can run it"],
      ["Result", "A weekly digest of browsing habits, generated entirely on your own machine."]
    ]
  },
  {
    id: "cradle", year: "2026",
    title: "65DegreeCradle",
    blurb: "Parametric Onshape phone cradle with a fixed 65° viewing angle and cable routing, designed for FDM printing.",
    cover: "assets/img/projects/cradle-cover.jpg",
    images: ["assets/img/projects/cradle-iso.jpg", "assets/img/projects/cradle-front.jpg"],
    skills: ["Onshape", "3D Printing", "Design for Manufacturing"],
    link: "https://github.com/Vivaan-Vora/65DegreeCradle",
    body: [
      ["Problem", "A desk stand has to hold a phone steady, let it charge, and still print cleanly in one part."],
      ["What I built", "• Fully parametric model: slot width, angle, base depth, and fillets are named variables\n• Fully constrained sketches before any 3D features, to avoid rebuild errors\n• A 20 × 14 mm cable channel sized for a standard charging connector\n• 3 mm fillets and an 80 mm base for print quality and tip resistance"],
      ["Result", "A single printable part where any dimension can change and every feature updates with it."]
    ]
  },
  {
    id: "fall", year: "2026", org: "BananaBots at UCSC",
    title: "Wearable Fall Detection",
    blurb: "Accelerometer and gyroscope fusion that classifies 6 activities and detects falls with 97% accuracy.",
    cover: "assets/img/projects/fall-cover.jpg",
    images: [],
    skills: ["Sensor Fusion", "scikit-learn", "Python"],
    stats: [["97%", "fall-detection accuracy"], ["2,400", "labeled samples"], ["6", "activity classes"]],
    body: [
      ["Problem", "A wearable has to tell a real fall apart from everyday motion like sitting down quickly or running."],
      ["What I built", "• Sensor fusion pipelines that merge accelerometer and gyroscope streams\n• A 6-class activity classifier\n• A fall detector trained and tuned on 2,400 labeled samples"],
      ["Result", "97% fall-detection accuracy, built with BananaBots at UCSC."]
    ]
  },
  {
    id: "rocket", year: "2025", org: "Rocket Team at UCSC",
    title: "Rocket Flight Tracking",
    blurb: "Real-time computer vision on a Raspberry Pi that tracks rocket flights at 28 FPS and streams over Wi-Fi.",
    cover: "assets/img/projects/rocket-cover.jpg",
    images: [],
    skills: ["Computer Vision", "Raspberry Pi", "TensorFlow", "scikit-learn", "Python"],
    stats: [["28 FPS", "real-time tracking"], ["−18%", "post-flight tracking error"]],
    body: [
      ["Problem", "A rocket moves fast and small against the sky, and the tracker has to run on lightweight embedded hardware."],
      ["What I built", "• A tracking pipeline on a Raspberry Pi that streams over Wi-Fi\n• Two optimized tracking models, in TensorFlow and scikit-learn"],
      ["Result", "Sustained 28 FPS tracking and an 18% cut in post-flight tracking error, on the Rocket Team at UCSC's computer vision subteam."]
    ]
  }
];

/* Interest areas: each lists the project ids and experience/leadership orgs that relate to it */
const INTERESTS = [
  { icon: "bi-robot", title: "Robotics & Controls", projects: ["pid", "ros2", "avoidance", "routix", "fall"], roles: ["KnowYi Technologies Inc", "BananaBots at UCSC"] },
  { icon: "bi-camera-video", title: "Computer Vision", projects: ["avoidance", "rocket"], roles: ["Rocket Team at UCSC", "BananaBots at UCSC"] },
  { icon: "bi-diagram-3", title: "Reinforcement Learning", projects: ["routix"], roles: ["AI Explainability and Accountability Lab at UCSC"] },
  { icon: "bi-stars", title: "AI Agents & LLMs", projects: ["fixitlens"], roles: ["Tech4Good Lab at UCSC", "AI Explainability and Accountability Lab at UCSC"] },
  { icon: "bi-heart-pulse", title: "Health & Assistive Tech", projects: ["fall"], roles: ["EZRE LLC", "BananaBots at UCSC"] },
  { icon: "bi-rocket-takeoff", title: "Aerospace", projects: ["rocket"], roles: ["Rocket Team at UCSC"] },
  { icon: "bi-box", title: "CAD & Product Design", projects: ["cradle"], roles: [] },
  { icon: "bi-people", title: "Community & Leadership", projects: [], roles: ["Blueprint at UCSC", "Project RISHI Chapter at UCSC", "Boy Scouts of America"] }
];

/* Skill → discipline. Disciplines and their colors are in DISCIPLINES. */
const DISCIPLINES = {
  software: { name: "Software", color: "#0b7468" },
  ml:       { name: "ML / AI", color: "#2bb5a3" },
  hardware: { name: "Hardware & CAD", color: "#e0703f" },
  robotics: { name: "Robotics & Controls", color: "#d6a13a" }
};

const SKILLS = {
  software: ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "MATLAB", "SQL", "React",
    "FastAPI", "Flask", "REST APIs", "Docker", "Git / GitHub",
    "NumPy"],
  ml: ["PyTorch", "TensorFlow", "OpenCV", "scikit-learn", "Computer Vision", "Reinforcement Learning", "CARLA", "RAG Pipelines",
    "Multi-Agent Systems"],
  hardware: ["PCB / Board-Level Design", "SolidWorks", "Fusion 360", "AutoCAD", "Onshape", "STM32",
    "Arduino", "Raspberry Pi", "3D Printing", "Design for Manufacturing", "Verilog"],
  robotics: ["Control Systems", "Simulink", "Sensor Fusion", "Path Planning", "ROS2", "Gazebo"]
};

/* Sub-branches for the skill graph: discipline → group → skills.
   Every skill in SKILLS should appear in exactly one group. */
const SKILL_GROUPS = {
  software: {
    "Languages": ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "MATLAB", "SQL"],
    "Web & APIs": ["React", "FastAPI", "Flask", "REST APIs"],
    "Data & Tooling": ["NumPy", "Docker", "Git / GitHub"]
  },
  ml: {
    "Frameworks": ["PyTorch", "TensorFlow", "OpenCV", "scikit-learn"],
    "Vision & RL": ["Computer Vision", "Reinforcement Learning", "CARLA"],
    "LLMs & Agents": ["RAG Pipelines", "Multi-Agent Systems"]
  },
  hardware: {
    "CAD & Fabrication": ["SolidWorks", "Fusion 360", "AutoCAD", "Onshape", "3D Printing", "Design for Manufacturing"],
    "Embedded & Boards": ["PCB / Board-Level Design", "STM32", "Arduino", "Raspberry Pi", "Verilog"]
  },
  robotics: {
    "Controls": ["Control Systems", "Simulink"],
    "Sensing": ["Sensor Fusion"],
    "Planning & Sim": ["Path Planning", "ROS2", "Gazebo"]
  }
};
