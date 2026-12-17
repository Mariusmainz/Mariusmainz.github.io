export interface PersonalInfo {
  name: string
  title: string
  tagline: string
  email: string
  phone: string
  location: string
  linkedin: string
  cvPath: string
  photoPath: string
  about: string
}

export interface ExperienceEntry {
  id: string
  role: string
  company: string
  location: string
  period: string
  description: string
}

export interface EducationEntry {
  id: string
  degree: string
  field: string
  institution: string
  period: string
  description?: string
  images?: { src: string; caption?: string }[]
}

export interface ProjectMedia {
  type: 'image' | 'pdf' | 'press'
  src: string
  caption?: string
  label?: string
  download?: boolean
}

export interface Project {
  id: string
  title: string
  period?: string
  shortDescription: string
  tags: string[]
  detail: string
  type: 'professional' | 'personal' | 'academic'
  media?: ProjectMedia[]
}

export type Skills = Record<string, string[]>

export const personal: PersonalInfo = {
  name: 'Marius Mainz Elkjær',
  title: 'Electrical Engineer · MSc',
  tagline: 'IC design, embedded systems, and hardware-aware software.',
  email: 'Marius.mainze@gmail.com',
  phone: '+45 61 69 37 83',
  location: 'Copenhagen, Denmark',
  linkedin: 'https://www.linkedin.com/in/marius-mainz-elkjær-60664822b',
  cvPath: '/Resources/CV_english_mme.pdf',
  photoPath: '/Resources/marius-portrait.jpg',
  about: `Electrical engineer with an MSc from DTU completed in August 2026 and over four years of industry experience in electronics, semiconductor engineering, and software development. My experience ranges from transistor-level circuit design to system-level development, software integration, and engineering workflow automation. I enjoy solving problems across technical disciplines and exploring how software, automation, and AI can improve engineering processes.`,
}

export const experience: ExperienceEntry[] = [
  {
    id: 'ic-optimize',
    role: 'Application Engineer',
    company: 'IC Optimize',
    location: 'Kongens Lyngby',
    period: 'Jul 2025 – Present',
    description: 'Initially employed as a student assistant, now full-time. Develop software tools for automated analog IC design optimisation, with primary responsibility for the Cadence Virtuoso integration framework. Build simulation interfaces, GUIs, and engineering workflows using SKILL, Go, and Vue, and design analog IC testbenches to validate optimisation algorithms.',
  },
  {
    id: 'pascal',
    role: 'Student Assistant – R&D',
    company: 'Pascal A/S',
    location: 'Herlev',
    period: 'Mar 2022 – Jul 2025',
    description: 'Led automated audio testing of class D amplifiers. Focus in software R&D with occasional hardware design tasks.',
  },
  {
    id: 'kite',
    role: 'Shop Manager',
    company: 'KiteDanmark',
    location: 'Copenhagen',
    period: '2019 – 2022',
    description: 'Managed shop operations.',
  },
  {
    id: 'avis',
    role: 'Car Rental Agent',
    company: 'Avis Budget Group',
    location: 'Copenhagen',
    period: 'May 2017 – Jun 2018',
    description: 'Customer service and vehicle fleet management.',
  },
]

export const education: EducationEntry[] = [
  {
    id: 'dtu-msc',
    degree: "Master's Degree",
    field: 'Electrical Engineering (IC Design)',
    institution: 'DTU',
    period: '2024 – Aug 2026',
    description: 'Completed an MSc specializing in IC design at DTU Electro. Coursework covered analog/digital IC design, VLSI, and semiconductor physics.',
  },
  {
    id: 'hkust',
    degree: 'Study Exchange',
    field: 'IC Design Engineering',
    institution: 'HKUST',
    period: 'Sep 2025 – Dec 2025',
    description: 'Exchange semester at Hong Kong University of Science and Technology, focusing on IC design engineering. Courses: CMOS VLSI Design, Semiconductor Devices for Integrated Circuit Design, Business for Electronic Engineers.',
    images: [
      { src: '/Resources/hk1.jpg' },
      { src: '/Resources/hk2.jpg' },
      { src: '/Resources/hk3.jpg' },
      { src: '/Resources/hk4.jpg' },
    ],
  },
  {
    id: 'dtu-bsc',
    degree: "Bachelor's Degree",
    field: 'Electrical Engineering',
    institution: 'DTU',
    period: '2020 – 2023',
    description: 'Core electrical engineering curriculum: circuit theory, signals, embedded systems, and electronics.',
  },
  {
    id: 'military',
    degree: 'Military Service',
    field: '3rd Marine Squadron · Danish Army',
    institution: 'Almegårds Kaserne',
    period: 'Aug 2018 – Dec 2018',
    description: 'Conscript training at the 3rd Marine Squadron (Marineeskadronen) on Bornholm, part of the Reconnaissance Battalion at the Guard Hussar Regiment. The unit combines traditional infantry work with maritime and coastal operations in the rugged cliff and coastline terrain of Bornholm. Training covered marksmanship, navigation, first aid, CBRN (chemical, biological, radiological, and nuclear threats), and signals. Completed the Marine Decathlon — a demanding final skills assessment. Selected to represent the regiment at a multi-discipline shooting competition in Holstebro against units from across the Danish Army, where the team was awarded a gold medal.',
  },
]

export const projects: Project[] = [
  {
    id: 'masters-thesis',
    title: 'Master’s Thesis: CMOS Integrated Capacitive DCDC Converter',
    period: 'Feb – Aug 2026 · DTU / GN Hearing',
    shortDescription: 'Safe start-up for a multi-output switched-capacitor ladder DC–DC converter in 22 nm FD-SOI.',
    tags: ['Analog IC Design', 'Power Electronics', 'Cadence Virtuoso', 'FD-SOI', 'Thesis'],
    detail: `Safe Start-up for a Multi-Output Switched-Capacitor Ladder DC–DC Converter in 22 nm FD-SOI.

Abstract: Hearing instruments powered from a single lithium-ion cell require several lower supply voltages, which a multi-output switched-capacitor ladder converter can generate in standard CMOS without inductors. The quintuple-output ladder demonstrated in the Bossa prototype provides such conversion in a 28 nm fully depleted silicon-on-insulator (FD-SOI) process, but safe start-up remained unresolved. At initial power-up, the ladder’s internal nodes do not yet settle to well-defined voltages. If the regular switching clocks are enabled directly from this state, uncontrolled charge redistribution can occur, leading to large inrush currents and excessive device terminal stress.

This thesis defines start-up requirements covering inrush current, pre-charge accuracy, terminal stress, robustness, implementation overhead and start-up time. Four candidate start-up strategies are analyzed on the baseline converter, from which a combination of passive pre-charge and per-rail active pre-charge based on an operational transconductance amplifier (OTA) is selected. The passive network establishes an initial ladder-voltage distribution during the early input ramp, while the active regulators correct the remaining rail-voltage errors and supply the start-up loads. The strategy is implemented in 28 nm FD-SOI and subsequently ported to 22 nm FD-SOI.

With the load on each rail ramped from 0 to 1 mA during start-up, the simulated peak inrush current at clock enable is 5.7 mA in 28 nm and 4.3 mA in 22 nm against a 100 mA limit. Output and flying-capacitor pre-charge errors remain below 4 mV against a 70 mV limit, while the maximum switch terminal voltage remains close to its steady-state value. At the nominal process corner, start-up can be reduced to 53 µs in 28 nm and 48 µs in 22 nm before a requirement is violated. The corresponding start-up energy efficiencies are 66.5% and 66.4%, respectively.

The 22 nm port requires device reselection and a change of resistor type but no structural modification of the start-up strategy. The results demonstrate that combined passive and per-rail active pre-charge provides a feasible method for safe loaded start-up of the multi-output ladder converter in both 28 nm and 22 nm FD-SOI.`,
    type: 'academic',
    media: [
      { type: 'pdf', src: '/Resources/projects/cmos-integrated-dcdc-converter.pdf', label: 'Download Thesis', download: true },
    ],
  },
  {
    id: 'audio-test',
    title: 'Automated Audio Test Setup',
    period: 'During Pascal A/S employment · Mar 2022 – Jul 2025',
    shortDescription: 'Fully automated test system for class D audio amplifiers.',
    tags: ['Python', 'Robot Framework', 'APx', 'Test Automation'],
    detail: 'Fully automated audio test setup mainly written in Python, used for production and R&D testing of class D amplifiers at Pascal A/S.',
    type: 'professional',
  },
  {
    id: 'pcb-gpio',
    title: 'GPIO Test PCB',
    period: 'During Pascal A/S employment · Mar 2022 – Jul 2025',
    shortDescription: 'PCB design for automated GPIO testing circuit.',
    tags: ['Altium Designer', 'PCB Design', 'Hardware'],
    detail: 'Designed a custom PCB at Pascal A/S for automated GPIO functional testing, integrating with the Python test framework.',
    type: 'professional',
  },
  {
    id: 'openroad',
    title: 'Autonomous Digital Integration (OpenROAD)',
    shortDescription: 'Autonomous integration of digital blocks using OpenROAD Flow Scripts.',
    tags: ['Cadence', 'ORFS', 'IC Design', 'PDK'],
    detail: 'Autonomous integration of digital blocks in Cadence using OpenROAD Flow Scripts with a closed PDK for DTU. NDA protected until 2028.',
    type: 'professional',
  },
  {
    id: 'skill-gui',
    title: 'SKILL GUI for Virtuoso',
    period: 'During IC Optimize employment · From Jul 2025',
    shortDescription: 'Frontend SKILL GUI for Cadence Virtuoso.',
    tags: ['SKILL', 'Cadence', 'Virtuoso'],
    detail: 'Built a frontend GUI using the SKILL scripting language inside Cadence Virtuoso to streamline IC design workflows at IC Optimize.',
    type: 'professional',
  },
  {
    id: 'result-viewer',
    title: 'Result Viewer – IC Optimize OPUS',
    shortDescription: 'Application for viewing IC simulation results.',
    tags: ['Go', 'Vue', 'Wails', 'IC Design', 'Tooling'],
    detail: 'Result viewer application for IC Optimize OPUS built with Wails — combining a Go backend with a Vue frontend. Enables engineers to visualize and compare simulation outputs efficiently.',
    type: 'professional',
    media: [
      { type: 'image', src: '/Resources/projects/result-viewer-screenshot.png', caption: 'Result Viewer application' },
    ],
  },
  {
    id: 'liquid-container',
    title: 'Automated Liquid Container (Beer Bong)',
    period: 'Summer 2021 – c. 2023',
    shortDescription: 'Automated liquid dispenser with DC motors, sensors, and internal timer.',
    tags: ['Embedded', 'C', 'DC Motors', 'Sensors', '3D Printing'],
    detail: 'Ølbong is an automated liquid dispenser built from scratch — designed, assembled, and programmed as a personal embedded systems project. It uses DC motors, a custom trigger mechanism, internal timer logic, and multiple sensors to automate dispensing. Development spanned three versions: V1 in summer 2021, V2 around 2022, and V3 around 2023. Featured in Politiken.',
    type: 'personal',
    media: [
      { type: 'image', src: '/Resources/projects/olbong-render.png', caption: '3D render of the final design' },
      { type: 'image', src: '/Resources/projects/olbong-workspace.jpg', caption: 'Assembly workspace' },
      { type: 'press', src: '/Resources/projects/olbong-politiken.jpg', caption: 'Featured in Politiken' },
    ],
  },
  {
    id: 'engagement-circuit',
    title: 'Companio',
    period: 'Sep 2024',
    shortDescription: 'Smart engagement feedback device with LCD display and cloud control.',
    tags: ['Embedded', 'IoT', 'LCD', 'Cloud', 'Product Design'],
    detail: 'Companio is a personal project exploring real-time engagement feedback through a hardware device with an LCD display and cloud-connected control interface. Includes a working prototype and a product application concept.',
    type: 'personal',
    media: [
      { type: 'image', src: '/Resources/projects/companio-prototype.png', caption: 'Prototype v2' },
      { type: 'pdf', src: '/Resources/projects/companio-application.pdf', label: 'View Application' },
    ],
  },
  {
    id: 'thesis',
    title: 'Bachelor Thesis: Loudspeaker Protection',
    period: '2023 · DTU / Pascal Audio',
    shortDescription: 'Dynamic DSP filters for loudspeaker protection.',
    tags: ['DSP', 'MATLAB', 'Audio', 'Thesis'],
    detail: '"Protection Algorithms for Loudspeakers": Investigation of dynamic filters for mechanical and thermal protection of loudspeakers using DSP. Submitted as part of the BSc in Electrical Engineering at DTU.\n\nAbstract: This paper investigates a method for protecting a loudspeaker in an enclosure from thermal damage and mechanical excursion limits, that could cause harmonic distortion from nonlinearities or even mechanical damage, using an algorithm based on digital signal processing. Thermal protection is only briefly covered in this paper due to resource constraints, while mechanical protection is investigated in further depth. The algorithm is a feedforward system based on a linear loudspeaker model that neglects losses from the inductor. Measurements of the output voltage of an audio amplifier show that, with the algorithm implemented, the output voltage is limited with the expected characteristics but slightly underdamped. Other measurements of a loudspeaker show that the amount of total harmonic distortion is reduced in exposed frequency bands when applying the algorithm. In order to obtain a desired response, different tuning of parameters within the algorithm is discussed as well as the advantages and limitations of the algorithm.',
    type: 'academic',
    media: [
      { type: 'pdf', src: '/Resources/projects/loudspeaker-protection.pdf', label: 'Read Thesis' },
    ],
  },
  {
    id: 'drone',
    title: 'Autonomous Drone Navigation',
    period: 'Spring 2022',
    shortDescription: 'Designed and built a self-stabilizing quadcopter from scratch — PCB, firmware, and CAD.',
    tags: ['Embedded', 'PCB Design', 'MATLAB', 'Control Systems', 'CAD'],
    detail: 'Designed and built a fully functioning quadcopter UAV from the ground up. Developed a custom PCB built around a Teensy 4.0 MCU and MPU9250 IMU, controlling four brushless motors via ESCs. Implemented the open-source dRehmFlight firmware for PID-based roll, pitch, and yaw stabilization. Modelled and simulated the system in MATLAB/Simscape to tune the controllers. The frame was parametrically CAD-modelled and 3D-printed in carbon fiber-infused PETG, resulting in a 1.25 kg platform with 3.5 kg of total motor thrust.',
    type: 'academic',
    media: [
      { type: 'pdf', src: '/Resources/projects/drone-poster.pdf', label: 'View Poster' },
    ],
  },
  {
    id: 'sorting-machine',
    title: 'Automated Sorting Machine',
    shortDescription: 'DTU group project: automated object sorting system.',
    tags: ['Embedded', 'Mechanical', 'DTU', 'Automation'],
    detail: 'Group project at DTU designing and building an automated sorting machine. Covers mechanical design, embedded control, and systems integration.',
    type: 'academic',
    media: [
      { type: 'pdf', src: '/Resources/projects/sorting-machine.pdf', label: 'View Report' },
    ],
  },
]

export const skills: Skills = {
  'Embedded & Hardware': ['Embedded Systems', 'PCB Design', 'FPGA', 'Circuit Analysis', 'Analog IC Design', 'DSP', 'Motor Control', 'I2C / SPI / UART'],
  'Software & Tools': ['Python', 'C', 'C++', 'Go', 'MATLAB', 'Vue', 'SKILL', 'Verilog / VHDL', 'Robot Framework', 'Test Automation', 'Git', 'Linux / Bash'],
  'EDA & CAD': ['Cadence', 'Altium Designer', 'KiCAD', 'LTSpice', 'Xilinx Vivado', 'Quartus', 'ORFS', 'APx', 'OMNeT++'],
}
