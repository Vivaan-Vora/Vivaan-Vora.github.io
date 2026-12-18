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
    "I am a Robotics Engineering student at UC Santa Cruz working where hardware meets software. My projects include real-time computer vision on a Raspberry Pi, wearable sensor fusion for fall detection, feedback-control simulation, and warehouse navigation agents.",
    "I am currently a Robotics & ML Intern at KnowYi Technologies and an undergraduate researcher in reinforcement learning for autonomous driving and multi-agent AI systems. I am also VP of Operations at Blueprint at UCSC, which builds software for nonprofits, and an Eagle Scout. I am seeking robotics, embedded, and ML engineering internships."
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
    dates: "Expected Jun 2028",
    notes: ["Minor in Technology and Information Management"],
    coursework: ["Data Structures and Algorithms", "Computer Systems and Assembly", "Computer Systems and C Programming",
      "Logic Design", "Statics and Mechanics of Materials", "Linear Algebra", "Differential Equations",
      "Vector Calculus", "Probability and Statistics", "Discrete Mathematics", "Physics (Mechanics, E&M)"]
  }
];

const EXPERIENCE = [
  {
    role: "Robotics & ML Intern", org: "KnowYi Technologies Inc", where: "",
    logo: "KY", start: "2026-09", end: null,
    summary: "A Python diagnosis system that separates real hardware faults from test-fixture problems in controller power-on failures.",
    skills: ["Python", "Test Design", "Fuzzing", "Data Validation", "Failure Analysis", "Reproducible Builds", "Git / GitHub"],
    points: [
      "Built a rules-based Python engine that reviews power-on test records and classifies each failure as a likely hardware fault or a test-fixture issue. It reports \"not enough evidence\" instead of guessing and proposes the next test that would settle the question.",
      "Hardened input handling so malformed or missing data returns a clear status. A frozen 24-case edge suite went from 9 crashes to all passing, and 6,000 randomized broken inputs produced zero crashes across 53 automated tests.",
      "Fixed a cross-version bug so results are identical on Python 3.9 to 3.13, and pinned every result to a commit and file hash so any run can be reproduced exactly.",
      "Modeled test fixtures separately from configuration changes so one fixture is never counted as two independent pieces of evidence, and integrated outputs with other teams through versioned data formats."
    ]
  },
  {
    role: "Software Engineer Intern", org: "EZRE LLC", where: "",
    logo: "EZ", start: "2026-06", end: "2026-08",
    summary: "Accessible payment features for blind and low-vision users.",
    skills: ["TypeScript", "Square POS API", "REST APIs", "Screen Reader Accessibility", "QA & Release Testing"],
    points: [
      "Built core payment pipeline features for an accessibility-focused receipt startup based in Washington, D.C.",
      "Integrated the Square POS API in TypeScript for itemized receipts and accessible in-app tipping at checkout.",
      "Tested VoiceOver and TalkBack on 3+ device configurations and shipped 10+ UI fixes across 3 release builds."
    ]
  },
  {
    role: "Undergraduate Researcher", org: "AI Explainability and Accountability (AIEA) Lab", where: "UC Santa Cruz",
    logo: "AI", start: "2026-06", end: null,
    summary: "Interpretability and reinforcement learning for autonomous-vehicle perception.",
    skills: ["Reinforcement Learning", "CARLA", "Vista", "Interpretability", "LSTM", "Python"],
    points: [
      "Trained reinforcement learning agents across 4 driving scenarios in two simulators, CARLA and Vista.",
      "Compared two interpretability methods: compositional explanations for LSTM models and Self-Explaining Neural Networks."
    ]
  },
  {
    role: "Undergraduate Researcher", org: "Tech4Good Lab", where: "UC Santa Cruz",
    logo: "T4G", start: "2026-01", end: null,
    summary: "Multi-agent orchestration and retrieval for persistent chatbot memory.",
    skills: ["Multi-Agent Systems", "Google ADK", "Gemini", "RAG Pipelines", "Pinecone", "MCP Servers", "Python"],
    points: [
      "Designed multi-agent orchestration across 3 architectures on Google ADK and Gemini (LoopAgent, ParallelAgent, and a custom dual-runner).",
      "Built RAG pipelines on Pinecone with MCP servers, cutting average agent latency 22% across 5 dimensions."
    ]
  },
  {
    role: "Robotics Engineering Team Member", org: "BananaBots at UCSC", where: "UC Santa Cruz",
    logo: "BB", start: "2026-03", end: null,
    summary: "Wearable sensing for activity recognition and fall detection.",
    skills: ["Sensor Fusion", "IMU (Accel / Gyro)", "Random Forest", "scikit-learn", "Python"],
    points: [
      "Built sensor fusion pipelines that merge accelerometer and gyroscope streams to classify 6 human activities.",
      "Trained and tuned a Random Forest fall-detection classifier to 97% accuracy on 2,400 labeled samples."
    ]
  },
  {
    role: "Team Member", org: "Tactile Maps Project", where: "",
    logo: "TM", start: "2026-08", end: null,
    summary: "A computer vision pipeline that turns hand-tracing videos into structured usage metrics.",
    skills: ["Computer Vision", "Python", "Technical Documentation", "Git / GitHub"],
    points: [
      "Built a pipeline that registers the map page, tracks fingertip coordinates, and computes dwell times across 200+ recorded sessions.",
      "Contributed 16 of 43 commits (Aug to Nov 2026) to a 20-file Python codebase, including architecture documentation and a documented end-to-end run script."
    ]
  },
  {
    role: "Computer Vision Team Member", org: "Rocket Team at UCSC", where: "UC Santa Cruz",
    logo: "RT", start: "2025-08", end: "2025-12",
    summary: "Real-time computer vision for tracking rocket flights on embedded hardware.",
    skills: ["Computer Vision", "Raspberry Pi", "TensorFlow", "scikit-learn", "Python"],
    points: [
      "Built a real-time pipeline on a Raspberry Pi that tracks flights at 28 FPS and streams over Wi-Fi.",
      "Reduced post-flight tracking error 18% by optimizing 2 TensorFlow and scikit-learn models over the season."
    ]
  }
];

const LEADERSHIP = [
  {
    role: "VP of Operations", org: "Blueprint at UCSC", logo: "BP", start: "2026-01", end: null,
    summary: "Lead project scoping, sprint coordination, and client communication for 20+ developers across 4 nonprofit projects.",
    skills: ["Project Management", "Agile & Sprints"]
  },
  {
    role: "Fundraising Chair", org: "Project RISHI at UCSC", logo: "PR", start: "2026-03", end: null,
    summary: "Lead fundraising outreach to 30+ donors and track finances for rural development projects.",
    skills: []
  },
  {
    role: "Eagle Scout", org: "Boy Scouts of America", logo: "BSA", start: "2017-01", end: "2024-09", label: "Jan 2017 – Sep 2024",
    summary: "Held 5 troop leadership roles over 7 years, led weekly meetings, and contributed 350+ service hours.",
    skills: []
  }
];

const PROJECTS = [
  {
    id: "routix", year: "2026", tag: "Featured",
    title: "Routix",
    blurb: "A 2D and 3D warehouse navigation simulator that compares A* planning with agents that learn by trial and error.",
    cover: "assets/img/projects/routix-cover.jpg",
    images: ["assets/img/projects/routix-2d-3d.jpg", "assets/img/projects/routix-voxel.jpg", "assets/img/projects/routix-grid.jpg"],
    skills: ["Python", "PyTorch", "Reinforcement Learning", "Path Planning (A*)", "NumPy", "Matplotlib", "Simulation"],
    link: "https://github.com/Vivaan-Vora/Routix",
    body: [
      ["Why", "Navigation breaks when warehouse layouts change, which lowers throughput and forces manual intervention. Routix lets teams test navigation behavior in simulation before deploying it."],
      ["What I built", "• 2D grid and 3D voxel environments with moving obstacles and adjustable difficulty\n• Voxel connectivity validation so every generated 3D layout is navigable\n• 2D and 3D sensor simulation modules\n• A* planning alongside Q-learning and DQN agents trained in PyTorch\n• Logging, scoring, failure analysis, and 3 diagnostic tools that benchmark route reliability across layouts"],
      ["Pipeline", "Generate a layout, simulate sensor observations, run planners and learning agents, log reward, stability, and failure metrics, then analyze with plots, leaderboards, and diagnostic reports."]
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
    blurb: "A PID controller written from scratch that balances a nonlinear cart-pole and recovers from disturbances in real time.",
    cover: "assets/img/projects/pid-stable.jpg",
    images: ["assets/img/projects/pid-stable.jpg", "assets/img/projects/pid-unstable.jpg"],
    skills: ["Python", "Control Systems", "PID Tuning", "Numerical Methods (RK4)", "NumPy", "Pygame", "Matplotlib", "Simulation"],
    link: "https://github.com/Vivaan-Vora/PID-Inverted-Pendulum-Simulation",
    stats: [["0.14 s", "recovery time"], ["16.64%", "overshoot"], ["0.0028°", "steady-state error"]],
    body: [
      ["Overview", "The inverted pendulum on a cart is a classic unstable, nonlinear control problem. The pendulum starts at a random angle, the controller brings it upright, and it then recovers from a force impulse injected mid-run."],
      ["What I built", "• A nonlinear physics engine with RK4 and Euler integration\n• A PID controller with no control libraries, including output clamping, anti-windup, and derivative filtering\n• A real-time Pygame animation and a live Matplotlib dashboard of angle, rate, control effort, and error\n• Live gain tuning (Kp, Ki, Kd) with sliders while the simulation runs\n• Automatic step-response metrics and CSV/JSON logging for every run"],
      ["Results", "The stable configuration recovers from the disturbance in 0.14 s with 16.64% overshoot and 0.0028° steady-state error. A deliberately mis-tuned configuration is included and shows the pendulum losing balance."]
    ]
  },
  {
    id: "ros2", year: "2026",
    title: "ROS2 Sensor Fusion & Control",
    blurb: "A ROS2 stack for a simulated differential-drive robot that fuses IMU and wheel odometry into one pose estimate and computes drive commands toward a goal.",
    cover: "assets/img/projects/ros2-topic-graph.jpg",
    images: ["assets/img/projects/ros2-topic-graph.jpg"],
    skills: ["ROS2", "Gazebo", "C++", "Python", "Sensor Fusion", "IMU (Accel / Gyro)", "Control Systems", "Simulation"],
    body: [
      ["Overview", "A modular ROS2 Humble package for a differential-drive robot. Separate nodes handle sensing, pose estimation, and control, and one launch file starts them together with a Gazebo world."],
      ["What I built", "• A C++ sensor fusion node with a complementary filter that blends IMU heading with wheel odometry\n• A confidence score on every pose estimate, based on how fresh the sensor data is\n• A C++ proportional controller that turns distance and heading error into velocity commands, with speed limits and goal tolerances\n• Python nodes that publish simulated IMU and odometry data with configurable noise\n• A custom message type, plus a Gazebo robot model and world"],
      ["Configuration", "Filter weight, controller gains, speed limits, publish rates, and noise levels all live in one YAML file, so the system can be tuned without changing code."]
    ]
  },
  {
    id: "avoidance", year: "2026",
    title: "Visual Obstacle Avoidance",
    blurb: "A camera-only pipeline that detects objects with a pretrained PyTorch model and turns each frame into a steering command: go straight, turn, or stop.",
    cover: "assets/img/projects/avoidance-cover.jpg",
    images: ["assets/img/projects/avoidance-turn.jpg", "assets/img/projects/avoidance-stop.jpg"],
    skills: ["Python", "PyTorch", "OpenCV", "Computer Vision", "NumPy", "Test Design"],
    link: "https://github.com/Vivaan-Vora/Visual-Obstacle-Avoidance",
    body: [
      ["Overview", "Webcam frames go through an object detector, and a rule-based planner decides how to steer. It runs on a laptop camera with no depth sensor."],
      ["What I built", "• Two interchangeable pretrained detectors: SSDLite (torchvision) and YOLOv5s\n• A planner that treats larger boxes as closer, stops for obstacles in the center corridor, and steers away from ones at the side\n• A live overlay that shows detections and the current command, with optional video recording\n• Decision tests that run without a camera or a model"],
      ["Limits", "Box size only approximates distance. The images here come from the project's synthetic demo scene, which uses the same decision and overlay code as the live webcam mode."]
    ]
  },
  {
    id: "dispatch", year: "2026",
    title: "Dispatch",
    blurb: "A distributed task queue in Python that runs background jobs across worker processes and retries failures with exponential backoff.",
    cover: "assets/img/projects/dispatch-architecture.jpg",
    images: ["assets/img/projects/dispatch-architecture.jpg"],
    skills: ["Python", "FastAPI", "Redis", "PostgreSQL", "REST APIs", "Docker"],
    link: "https://github.com/Vivaan-Vora/Dispatch",
    body: [
      ["Overview", "Redis holds the IDs of pending jobs, while PostgreSQL stores each job's full state, so retry history survives a worker restart."],
      ["What I built", "• Worker processes that pull jobs from Redis and record every status change\n• A separate retry scheduler, so waiting on a failed job never blocks a worker\n• Exponential backoff, with jobs marked dead once their retries run out\n• A FastAPI service to submit, list, filter, and cancel jobs, plus a web dashboard"]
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
      ["Overview", "A single-part desk cradle built around three goals: stable support under the phone's weight, usable cable routing while charging, and geometry that prints cleanly."],
      ["Engineering notes", "• Fully parametric: slot width, stand angle, base depth, and fillet radius are named variables that update every feature\n• Fully constrained sketches before any 3D features, to avoid rebuild errors\n• A 20 × 14 mm cable channel sized for a standard charging connector\n• 3 mm fillets on external edges for better FDM surface quality and lower stress concentration\n• An 80 mm deep, 12 mm tall base to resist tipping"],
      ["Takeaway", "Small dimensional changes, such as slot depth or cutout width, have an outsized effect on usability, so they are worth testing early."]
    ]
  },
  {
    id: "fall", year: "2026", org: "BananaBots at UCSC",
    title: "Wearable Fall Detection",
    blurb: "Accelerometer and gyroscope fusion that classifies 6 activities and detects falls with 97% accuracy.",
    cover: "assets/img/projects/fall-cover.jpg",
    images: [],
    skills: ["Sensor Fusion", "IMU (Accel / Gyro)", "Random Forest", "scikit-learn", "Python"],
    stats: [["97%", "fall-detection accuracy"], ["2,400", "labeled samples"], ["6", "activity classes"]],
    body: [
      ["Overview", "With BananaBots at UCSC, I am building wearable sensing that recognizes what a person is doing and detects when they fall."],
      ["What I built", "• Sensor fusion pipelines that merge accelerometer and gyroscope streams to classify 6 activities\n• A Random Forest fall detector, trained and tuned on 2,400 labeled samples, that reaches 97% accuracy"]
    ]
  },
  {
    id: "rocket", year: "2025", org: "Rocket Team at UCSC",
    title: "Rocket Flight Tracking",
    blurb: "A real-time computer vision pipeline on a Raspberry Pi that tracks rocket flights at 28 FPS over Wi-Fi.",
    cover: "assets/img/projects/rocket-cover.jpg",
    images: [],
    skills: ["Computer Vision", "Raspberry Pi", "TensorFlow", "scikit-learn", "Python"],
    stats: [["28 FPS", "real-time tracking"], ["−18%", "post-flight tracking error"]],
    body: [
      ["Overview", "On the Rocket Team's computer vision subteam, I worked on tracking the rocket in flight with a camera system on embedded hardware."],
      ["What I built", "• A pipeline that sustains 28 FPS flight tracking on a Raspberry Pi and streams over Wi-Fi\n• Two optimized tracking models (TensorFlow and scikit-learn) that cut post-flight tracking error 18%"]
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
      ["Overview", "Mammoly is a risk assessment platform that weighs fairness alongside accuracy."],
      ["What I built", "• Logistic Regression and Random Forest models trained on 1,800+ clinical records, reaching 91% validation accuracy\n• A Streamlit front end for running risk assessments\n• A bias audit dashboard that shows model disparities across demographic subgroups"]
    ]
  }
];

/* Interest areas: each lists the project ids and experience/leadership orgs that relate to it */
const INTERESTS = [
  { icon: "bi-robot", title: "Robotics & Controls", projects: ["pid", "ros2", "avoidance", "routix", "fall"], roles: ["KnowYi Technologies Inc", "BananaBots at UCSC"] },
  { icon: "bi-camera-video", title: "Computer Vision", projects: ["avoidance", "rocket"], roles: ["Rocket Team at UCSC", "Tactile Maps Project"] },
  { icon: "bi-diagram-3", title: "Reinforcement Learning", projects: ["routix"], roles: ["AI Explainability and Accountability (AIEA) Lab"] },
  { icon: "bi-stars", title: "AI Agents & LLMs", projects: ["fixitlens"], roles: ["Tech4Good Lab", "AI Explainability and Accountability (AIEA) Lab"] },
  { icon: "bi-heart-pulse", title: "Health & Assistive Tech", projects: ["mammoly", "fall"], roles: ["EZRE LLC", "Tactile Maps Project"] },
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
  other:    { name: "Engineering Process", color: "#64748b" }
};

const SKILLS = {
  hardware: ["PCB / Board-Level Design", "SolidWorks", "Fusion 360", "AutoCAD", "Onshape", "Parametric CAD", "STM32",
    "Arduino", "Raspberry Pi", "3D Printing", "Design for Manufacturing", "Verilog", "Failure Analysis"],
  software: ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "MATLAB", "SQL", "HTML / CSS", "React",
    "FastAPI", "Flask", "Streamlit", "REST APIs", "Square POS API", "Firebase", "Redis", "PostgreSQL", "Docker", "Git / GitHub",
    "NumPy", "Matplotlib", "Pygame", "Data Validation", "Test Design", "Fuzzing", "Technical Documentation", "Reproducible Builds", "Screen Reader Accessibility"],
  ml: ["PyTorch", "TensorFlow", "OpenCV", "scikit-learn", "Computer Vision", "Reinforcement Learning", "CARLA", "Vista",
    "Interpretability", "LSTM", "Random Forest", "Logistic Regression", "ML Fairness", "RAG Pipelines", "Pinecone",
    "Multi-Agent Systems", "Google ADK", "Gemini", "Gemma", "MCP Servers"],
  robotics: ["Control Systems", "PID Tuning", "Simulink", "Sensor Fusion", "IMU (Accel / Gyro)", "Path Planning (A*)",
    "Simulation", "Numerical Methods (RK4)", "ROS2", "Gazebo"],
  other: ["Project Management", "Agile & Sprints", "QA & Release Testing"]
};

/* Sub-branches for the skill graph: discipline → group → skills.
   Every skill in SKILLS should appear in exactly one group. */
const SKILL_GROUPS = {
  hardware: {
    "CAD & Fabrication": ["SolidWorks", "Fusion 360", "AutoCAD", "Onshape", "Parametric CAD", "3D Printing", "Design for Manufacturing"],
    "Embedded & Boards": ["PCB / Board-Level Design", "STM32", "Arduino", "Raspberry Pi", "Verilog"],
    "Test & Debug": ["Failure Analysis"]
  },
  software: {
    "Languages": ["Python", "C", "C++", "Java", "TypeScript", "JavaScript", "MATLAB", "SQL", "HTML / CSS"],
    "Web & APIs": ["React", "FastAPI", "Flask", "Streamlit", "REST APIs", "Square POS API", "Firebase", "Redis", "PostgreSQL", "Screen Reader Accessibility"],
    "Data & Graphics": ["NumPy", "Matplotlib", "Pygame"],
    "Tooling & Quality": ["Docker", "Git / GitHub", "Test Design", "Fuzzing", "Data Validation", "Reproducible Builds", "Technical Documentation"]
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
    "Planning & Sim": ["Path Planning (A*)", "Simulation", "Numerical Methods (RK4)", "ROS2", "Gazebo"]
  },
  other: {
    "Teams & Delivery": ["Project Management", "Agile & Sprints", "QA & Release Testing"]
  }
};
