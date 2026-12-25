export const profile = {
  name: "Bashitha Sellapperuma",
  firstName: "Bashitha",
  lastName: "Sellapperuma",
  role: "Computer Systems Engineer",
  degree: "B.Sc. (Hons) in Computer Systems Engineering",
  institution: "Sri Lanka Institute of Information Technology (SLIIT)",
  email: "bashithasellapperuma07@gmail.com",
  phone: "+94 76 840 9814",
  phoneHref: "+94768409814",
  linkedin: "https://www.linkedin.com/in/bashitha-sellapperuma-468043247/",
  github: "https://github.com/Bashitha07",
  summary:
    "Computer Systems Engineering undergraduate at SLIIT focused on developing, optimising and securing hardware and software systems.",
  about: [
    "I work across the whole stack of a physical system: mathematical modelling, circuit simulation, PCB layout and bare-metal firmware. I care about the point where the abstraction stops holding up.",
    "My foundation runs through embedded systems, digital design, control theory, parallel computing and software engineering. Recent work includes an ATmega328P traffic controller written entirely in AVR Assembly, a closed-loop PID ball-on-beam rig built around an ESP32 and a time-of-flight sensor, and a 0011 sequence detector taken from Mealy FSM to a two-layer PCB.",
  ],
};

export const facts = [
  { label: "Based in", value: "Piliyandala, Colombo" },
  { label: "Degree", value: "B.Sc. (Hons) in Computer Systems Engineering, SLIIT" },
  { label: "Graduating", value: "September 2028" },
  { label: "Focus", value: "Embedded · Digital · Control" },
];

export type SkillGroup = { title: string; note: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Programming",
    note: "Languages I write firmware and tooling in",
    items: ["C", "C++", "AVR Assembly", "Python", "Java", "SQL", "MATLAB"],
  },
  {
    title: "Embedded & Hardware",
    note: "Bare-metal work on 8-bit and 32-bit targets",
    items: [
      "ATmega328P",
      "ESP32",
      "Finite state machines",
      "LFSRs",
      "Shift registers",
      "ADC",
      "Interrupts",
      "PWM",
      "VL53L0X ToF",
      "MG996R servo",
      "LDR sensing",
    ],
  },
  {
    title: "EDA, Simulation & Modelling",
    note: "From schematic capture to validated layout",
    items: [
      "KiCad",
      "Two-layer PCB design",
      "Proteus",
      "MATLAB / Simulink",
      "Cisco Packet Tracer",
    ],
  },
  {
    title: "Software & Cloud",
    note: "Application and data layers around the hardware",
    items: ["Git / GitHub", "PostgreSQL", "Firebase", "Linux"],
  },
  {
    title: "Working style",
    note: "How I operate inside a team",
    items: [
      "Analytical problem-solving",
      "Teamwork",
      "Technical communication",
      "Time management",
      "Adaptability",
    ],
  },
];

export type Category =
  | "Embedded & Control"
  | "Digital & Analog"
  | "Software & Systems"
  | "Networks";

export const categories: Category[] = [
  "Embedded & Control",
  "Digital & Analog",
  "Software & Systems",
  "Networks",
];

export type Project = {
  title: string;
  course: string;
  category: Category;
  desc: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    title: "Smart Traffic Junction Controller",
    course: "IE3064 · Embedded Systems",
    category: "Embedded & Control",
    desc: "A four-way intersection controller programmed entirely in AVR Assembly: an eight-state FSM with INT0 interrupt-driven deferred pedestrian crossing and 7-segment countdown, plus ADC ambient-light sensing with a 5 s hysteresis timer that switches the junction to 1 Hz night-mode flashing.",
    tags: ["ATmega328P", "AVR Assembly", "FSM", "ADC", "Interrupts"],
    href: "https://github.com/Bashitha07/Smart-Traffic-Junction-Controller",
  },
  {
    title: "Ball-on-Beam Position Control System",
    course: "IE3034 · Control Systems Engineering",
    category: "Embedded & Control",
    desc: "A real-time closed-loop PID prototype using an ESP32, a VL53L0X time-of-flight sensor and an MG996R servo, with transfer-function and state-space models derived, gains tuned in MATLAB/Simulink, and discrete-time PID firmware deployed to the target.",
    tags: ["ESP32", "PID", "State-space", "VL53L0X", "Simulink"],
    href: "https://github.com/Bashitha07",
  },
  {
    title: "ESP32 PID DC Motor Control",
    course: "IE2074 · Control Theory",
    category: "Embedded & Control",
    desc: "Closed-loop speed and position control of a DC motor on ESP32 with L298N driver and rotary-encoder feedback, using tuned PID algorithms validated against the modelled plant response.",
    tags: ["ESP32", "L298N", "Encoder", "PID"],
    href: "https://github.com/Bashitha07/ESP32-PID-DC-Motor-Control",
  },
  {
    title: "Digital Pattern Detection System",
    course: "IE3004 · Digital Systems Design",
    category: "Digital & Analog",
    desc: "A synchronous 0011 sequence detector combining a 4-bit maximal-length LFSR pattern generator, a 4-bit PISO shift register and a 4-state Mealy FSM. Timing and logic verified in Proteus, then taken to a two-layer through-hole PCB layout in KiCad.",
    tags: ["Mealy FSM", "LFSR", "PISO", "KiCad", "Proteus"],
    href: "https://github.com/Bashitha07/Digital-Pattern-Detector",
  },
  {
    title: "BCD Arithmetic Mini-Processor",
    course: "IE1044 · Digital Electronics",
    category: "Digital & Analog",
    desc: "A 4-bit processor executing Binary-Coded Decimal addition, subtraction and multiplication, built from combinational and sequential logic blocks rather than a microcontroller.",
    tags: ["BCD", "Combinational logic", "Sequential logic"],
    href: "https://github.com/Bashitha07/BCD-Arithmetic-Mini-Processor",
  },
  {
    title: "Multi-Stage Analog Signal Conditioner",
    course: "IE2034 · Analog Electronics",
    category: "Digital & Analog",
    desc: "A simulated conditioning chain with precision amplification, active filtering and level shifting for sensor interfacing, isolating a 2 kHz to 12 kHz passband around a BC547 front end.",
    tags: ["Analog design", "Active filters", "BC547", "Simulation"],
    href: "https://github.com/Bashitha07/Multi-Stage-Analog-Signal-Conditioner",
  },
  {
    title: "Digital 2-Digit Thermometer",
    course: "IE2044 · System Modelling & Prototyping",
    category: "Digital & Analog",
    desc: "A temperature-measurement system driving a 2-digit 7-segment display from an analog sensor through signal-conversion logic, covering the full 0 °C to 99 °C range.",
    tags: ["Sensor interfacing", "7-segment", "Signal conversion"],
    href: "https://github.com/Bashitha07/Digital-2-Digit-Thermometer",
  },
  {
    title: "Parallel Processing & Multiprocessor Architecture Analysis",
    course: "IE2064 · Advanced Computer Organization",
    category: "Software & Systems",
    desc: "A Python simulation suite evaluating parallel execution models, memory-hierarchy bottlenecks, cache-coherence protocols and speedup trade-offs across multiprocessor configurations, packaged as a unified desktop GUI.",
    tags: ["Python", "Cache coherence", "Bus contention", "Scheduling"],
    href: "https://github.com/Bashitha07/Design-and-Performance-Analysis-of-Parallel-Processing-and-Multiprocessor-Architectures",
  },
  {
    title: "BMS Restaurant Management System",
    course: "SE2012 · OOAD · SE2032 · DBMS",
    category: "Software & Systems",
    desc: "An order-processing and billing system for restaurant operations, built on a normalised relational schema with a Spring Boot service layer.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Normalisation"],
    href: "https://github.com/Bashitha07/BMS-Restaurant-System",
  },
  {
    title: "Automated Grocery Management System",
    course: "IE1004 · Computational Thinking & IoT",
    category: "Software & Systems",
    desc: "Pantry+ is an IoT grocery management system tracking inventory in real time with weight sensors, raising low-stock and expiry alerts to cut household food waste.",
    tags: ["IoT", "Sensors", "Inventory", "Alerts"],
    href: "https://github.com/Bashitha07/Automated-Grocery-Management-System",
  },
  {
    title: "Collaborative Workspace Platform",
    course: "Self-directed · Full-stack",
    category: "Software & Systems",
    desc: "A multi-tenant team task workspace with a real-time Kanban board, stateless JWT auth through Supabase, a Java 21 Spring Boot backend with Spring Security, and Supabase PostgreSQL secured by row-level security policies and tamper-resistant audit triggers.",
    tags: ["React 18", "Spring Boot", "Java 21", "Supabase", "PostgreSQL", "RLS"],
    href: "https://github.com/Bashitha07/collaborative-workspace",
  },
  {
    title: "Momentum: Anti-Procrastination Focus App",
    course: "Self-directed · Full-stack",
    category: "Software & Systems",
    desc: "A calm web app built to beat procrastination: 5-Min Ignition, Pomodoro and Deep Work timers behind a full-screen Distraction Shield, a Rule of 3 daily task limit, and a rule-based day planner that puts deadlines and energy peaks first. All tasks, sessions and plans stay in the browser with no backend.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "localStorage"],
    href: "https://github.com/Bashitha07/momentum",
  },
  {
    title: "Enterprise Network Design",
    course: "IE2004 · Computer Networks",
    category: "Networks",
    desc: "A scalable multi-subnet enterprise topology for a software company, with VLAN segmentation, dynamic routing, DHCP/DNS services and security ACLs modelled in Cisco Packet Tracer.",
    tags: ["VLAN", "Dynamic routing", "DHCP / DNS", "ACLs"],
    href: "https://github.com/Bashitha07/Network-Design-Group-Project",
  },
  {
    title: "Yahtzee Game Implementation in C",
    course: "SE1012 · Programming Methodology",
    category: "Software & Systems",
    desc: "The full Yahtzee ruleset implemented in C using structured programming, explicit state tracking and automated score validation across all scoring categories.",
    tags: ["C", "State tracking", "Score validation"],
    href: "https://github.com/Bashitha07",
  },
];

export const education = [
  {
    period: "2024 to 2028 (expected)",
    title: "B.Sc. (Hons) in Computer Systems Engineering",
    place: "Sri Lanka Institute of Information Technology (SLIIT)",
    note: "Embedded systems, digital design, control theory, parallel architecture, networking and software engineering.",
  },
  {
    period: "2023 / 2024",
    title: "G.C.E. Advanced Level (Physical Science)",
    place: "Mahanama College, Colombo 03",
    note: "Combined Mathematics (B) · Physics (C) · Chemistry (S)",
  },
  {
    period: "2020 / 2021",
    title: "G.C.E. Ordinary Level",
    place: "Mahanama College, Colombo 03",
    note: "Nine A grades.",
  },
];

export const certifications = [
  {
    title: "MATLAB Onramp",
    issuer: "MathWorks Training Services",
    id: "b53c821f-d57e-4ead-a436-35f45316d750",
    href: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=b53c821f-d57e-4ead-a436-35f45316d750",
  },
  {
    title: "Simulink Onramp",
    issuer: "MathWorks Training Services",
    id: "5f6b480e-25e5-47f9-8584-1727efcc674f",
    href: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=5f6b480e-25e5-47f9-8584-1727efcc674f",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    id: "128b1d6d-50ab-4e29-9f14-b137fbd802c3",
    href: "https://www.netacad.com/certificates/?issuanceId=128b1d6d-50ab-4e29-9f14-b137fbd802c3",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "AWS Educate",
    id: "2f3749dd-af05-481f-92be-de5870fcc34f",
    href: "https://www.credly.com/earner/earned/badge/2f3749dd-af05-481f-92be-de5870fcc34f",
  },
];

export const memberships: { title: string; detail?: string }[] = [
  {
    title: "IEEE Student Member",
  },
  {
    title: "IEEE Industry Applications Society",
    detail: "Student member",
  },
];

export const languages = [
  { name: "Sinhala", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
];

export type ReferenceDetail = { label: string; value: string; href?: string };

export type Reference = {
  name: string;
  role: string;
  org: string;
  details: ReferenceDetail[];
};

export const references: Reference[] = [
  {
    name: "Mr. Thisara Kasun Pushpasiri",
    role: "Assistant Director, Information Technology",
    org: "Data Protection Authority of Sri Lanka",
    details: [
      { label: "Qualifications", value: "BSc (ICT), MBA, LL.B., AAL (Apprenticeship), CCHRM, MCS" },
      {
        label: "Office",
        value: "2nd Floor, Block 2, BMICH, Bauddhaloka Mawatha, Colombo 07",
      },
      { label: "Tel", value: "+94 11 266 9602", href: "tel:+94112669602" },
      { label: "Mobile", value: "+94 71 636 2125", href: "tel:+94716362125" },
    ],
  },
  {
    name: "Mr. Dinith Primal",
    role: "Lecturer",
    org: "Department of Computer Systems Engineering, Faculty of Computing, SLIIT",
    details: [
      { label: "Institution", value: "Sri Lanka Institute of Information Technology (SLIIT)" },
      { label: "Mobile", value: "+94 76 675 7270", href: "tel:+94766757270" },
      { label: "Email", value: "dinith.p@sliit.lk", href: "mailto:dinith.p@sliit.lk" },
    ],
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
