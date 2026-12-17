export type Project = {
  id: string
  title: string
  subtitle: string
  description: string
  category: string
  status: 'completed' | 'in-progress'
  flagship: boolean
  challenge: string
  outcome: string
  tech: string[]
  github: string | null
  caseStudy: string | null
  link?: { label: string; url: string; external?: boolean }
}

export const projects: Project[] = [
  {
    id: 'cinderwatch',
    title: 'Cinderwatch: Wildfire Detection Node',
    subtitle: 'Solar-powered LoRaWAN sensor node for early wildfire detection',
    description:
      'Senior capstone (4-person team): an ESP32 node that reads temperature, humidity, PM2.5 and CO, runs multi-sensor detection logic on-device, and reports over LoRaWAN/TTN to a Node.js and React dashboard.',
    category: 'Embedded Systems · IoT · Senior Capstone',
    status: 'in-progress',
    flagship: true,
    challenge:
      'Avoiding false alarms from a noisy gas sensor. CO readings during warm-up triggered false alerts until the firmware ignored them and learned a baseline afterward.',
    outcome:
      'Detection logic (NORMAL/WATCH/ALERT) passes 24/24 labeled test cases. The 195B test plan targets at least 95% LoRa packet delivery over 24 h, 72 h solar operation, and 0 false alerts. Demoed to a local fire department.',
    tech: ['ESP32', 'C++', 'Arduino/PlatformIO', 'Wokwi', 'LoRaWAN/TTN', 'Node.js', 'React', 'Git'],
    github: null,
    caseStudy: null,
  },
  {
    id: 'nasa-lspace-pbe',
    title: "NASA L'SPACE: Prove-Before-Energize Interlock",
    subtitle: 'Fail-safe power interlock for robotic tool changers, written as a NASA technology proposal',
    description:
      "A safety interlock that powers a robotic tool only when three independent checks agree: seat, electrical continuity and contact force. Proposal written in the NASA L'SPACE Proposal Writing & Evaluation Experience (Fall 2026, Team 3); I was the embedded systems engineer on the engineering subteam.",
    category: 'Embedded Systems · Robotics · NASA Proposal',
    status: 'completed',
    flagship: false,
    challenge:
      'On the Moon and Mars, dust can make a connection look ready when it is not, and powering a bad connection can damage the tool or arm. The design has to prove the connection before power turns on, and fail safe if a sensor or the controller fails.',
    outcome:
      'Designed the Teensy 4.1 controller, Hall-effect seat sensing, 24-bit load-cell ADC, off-by-default power switch with external watchdog, and an F-RAM proof log committed before power. Scored 3.31/5 overall and 3.66/5 on technical merit from the expert panel. This is a proposal; the hardware has not been built.',
    tech: ['Teensy 4.1', 'C++', 'Hall-effect Sensing', 'ADS1220 ADC', 'Fail-safe Design', 'Watchdog', 'F-RAM', 'Siemens NX'],
    github: null,
    caseStudy: null,
  },
  {
    id: 'edge-ai',
    title: 'Edge AI Smart Entry Assistant',
    subtitle: 'Context-aware cyber-physical system with on-device AI inference',
    description:
      'A context-aware cyber-physical system that detects multi-user presence near a door, predicts departure intent, and triggers personalized reminders — all running on-device with no cloud dependency.',
    category: 'Embedded AI · Edge Computing',
    status: 'completed',
    flagship: false,
    challenge:
      'Running reliable ML inference on a microcontroller with tight memory and latency constraints while handling noisy BLE RSSI signals and multiple simultaneous users.',
    outcome:
      'Complete system architecture with event-driven firmware, a signal-processing pipeline, and an intent-classification model sized for ESP32/Raspberry Pi. Built and validated end to end in a Wokwi ESP32 simulation.',
    tech: ['C++', 'Python', 'ESP32', 'Raspberry Pi', 'BLE RSSI', 'Edge AI', 'Signal Processing', 'State Machines', 'Wokwi'],
    github: null,
    caseStudy: null,
    link: { label: 'Wokwi Simulation', url: 'https://wokwi.com/projects/481445168570159105', external: true },
  },
  {
    id: 'nasa-lspace-pbe',
    title: "NASA L'SPACE: Prove-Before-Energize Interlock",
    subtitle: 'NASA technology proposal for a safe-power interlock on robotic tool changers',
    description:
      "A proposal written in the NASA L'SPACE Proposal Writing & Evaluation Experience (Team 3). The interlock turns tool power on only when seat, continuity and contact-force checks all agree, and logs every decision before power is enabled.",
    category: 'Embedded Systems · Robotics · NASA Proposal',
    status: 'completed',
    flagship: false,
    challenge:
      'Lunar dust can make a tool connection look ready when it is not. The design has to refuse power on any disagreement between sensors, and stay unpowered while the controller is off, resetting or hung.',
    outcome:
      'I designed the controller and sensing: Teensy 4.1, Hall-effect seat sensor, 24-bit load-cell ADC, off-by-default power switch with external watchdog, and an F-RAM proof log written before power. Scored 3.31/5 overall and passed the maturation review. This is a proposal; the hardware has not been built.',
    tech: ['Teensy 4.1', 'C++', 'Hall-effect sensing', 'ADS1220', 'F-RAM', 'Fail-safe design', 'Siemens NX'],
    github: null,
    caseStudy: null,
  },
  {
    id: 'numina',
    title: 'Numina — AI Finance Assistant',
    subtitle: 'Conversational AI personal finance app powered by IBM watsonx',
    description:
      'A collaborative AI-powered personal finance assistant with multi-turn dialogue, budgeting guidance, and financial literacy coaching built on IBM watsonx Assistant.',
    category: 'Full-Stack · Conversational AI',
    status: 'completed',
    flagship: false,
    challenge:
      'Designing agentic conversational workflows that handle multi-turn financial guidance while maintaining context and staying accessible to non-technical users.',
    outcome:
      'Functional conversational AI app with intent recognition, context management, and structured financial dialogue flows.',
    tech: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'IBM watsonx', 'Figma'],
    github: 'https://github.com/Lakshmikandala0103/numina',
    caseStudy: null,
  },
  {
    id: 'job-application-bot',
    title: 'Job Application Bot',
    subtitle: 'AI-assisted job search, resume tailoring and application tracker',
    description:
      'A full-stack tool that finds internships from 14 sources, tailors a one-page resume and cover letter to each posting, tracks every application on a Kanban board, and sends Discord alerts for new matches.',
    category: 'Full-Stack · Automation · AI',
    status: 'completed',
    flagship: false,
    challenge:
      'Matching free-text job descriptions to the right resume content, and keeping jobs from many sources deduplicated and filtered.',
    outcome:
      'Deployed with a React front end and Node/TypeScript back end. Source is private; the live demo is public.',
    tech: ['TypeScript', 'Node.js', 'React', 'Playwright', 'Claude API', 'Turso'],
    github: null,
    caseStudy: null,
    link: { label: 'Live demo', url: 'https://job-application-bot-nine.vercel.app', external: true },
  },
  {
    id: 'real-estate-ml',
    title: 'Multimodal Real Estate Price Estimator',
    subtitle: 'CNN model fusing images and tabular data for property valuation',
    description:
      'CNN-based ML model combining property images with numerical tabular features to improve Southern California real estate price prediction accuracy.',
    category: 'Machine Learning · Computer Vision',
    status: 'completed',
    flagship: false,
    challenge:
      'Combining two fundamentally different data modalities — images and structured numerical features — into a unified model without one dominating the other.',
    outcome:
      'Applied dimensional reduction and feature selection to significantly enhance prediction outcomes.',
    tech: ['Python', 'CNNs', 'Feature Engineering', 'Dimensionality Reduction', 'Google Colab'],
    github: null,
    caseStudy: null,
    link: { label: 'Research Paper', url: '/real-estate-ml/paper.pdf', external: true },
  },
  {
    id: 'etl-migration',
    title: 'MongoDB → PostgreSQL ETL Migration',
    subtitle: 'Large-scale database migration with automated validation pipelines',
    description:
      'End-to-end migration of customer, product, and order data from MongoDB to PostgreSQL with automated validation, normalized schema design, and query performance optimization.',
    category: 'Data Engineering · Backend',
    status: 'completed',
    flagship: false,
    challenge:
      'Preserving referential integrity and data consistency while transforming unstructured NoSQL documents into a normalized relational schema at scale.',
    outcome:
      'Successfully migrated production data with automated validation and measurable query performance improvements.',
    tech: ['Python', 'SQL', 'PostgreSQL', 'MongoDB', 'ETL Pipelines', 'Git'],
    github: null,
    caseStudy: null,
  },
]

export const architectureLayers = [
  {
    id: 'sensor',
    label: 'Sensor Layer',
    color: '#00b4d8',
    items: ['BLE RSSI', 'Proximity Sensors', 'Motion Sensors', 'Door Events', 'Item Presence Detection'],
  },
  {
    id: 'signal',
    label: 'Signal Processing Layer',
    color: '#0096c7',
    items: ['RSSI Smoothing', 'Noise Reduction', 'Feature Extraction', 'Time-Series Logging'],
  },
  {
    id: 'decision',
    label: 'Decision Engine',
    color: '#00c896',
    items: ['Event-Driven State Machines', 'Multi-User Context', 'Departure Intent Logic', 'Edge-Case Handling'],
  },
  {
    id: 'inference',
    label: 'Inference Layer',
    color: '#0077a8',
    items: ['On-Device Classification', 'ESP32 / Raspberry Pi', 'Latency Optimization', 'Memory-Aware Model Design'],
  },
  {
    id: 'action',
    label: 'Action Layer',
    color: '#008b8b',
    items: ['Personalized Reminders', 'User-Specific Prompts', 'Real-Time Notifications', 'Reliable Triggering'],
  },
]