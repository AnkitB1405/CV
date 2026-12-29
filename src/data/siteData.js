// Centralized content model for easy portfolio updates without touching UI components.
export const profile = {
  name: 'Ankit Bembalgi',
  role: 'Aspiring Cybersecurity Analyst',
  location: 'India',
  tagline:
    'Aspiring cybersecurity analyst exploring systems through CTF challenges, homelab experimentation, and practical hands-on learning. I enjoy building, breaking, and understanding systems at a deeper level.',
  aboutParagraphs: [
    'I am a Computer Science student at PES University with a strong interest in cybersecurity, systems engineering, and artificial intelligence.',
    'Much of my learning comes from experimentation. I maintain an active homelab environment where I deploy self-hosted services, experiment with containers and automation tools, and test new technologies in a controlled environment.',
    'I enjoy solving Capture The Flag (CTF) challenges which allow me to explore vulnerabilities, reverse engineering problems, and real-world security concepts.',
    'I am also a member of LAYER8, the official cybersecurity club of PES University.'
  ],
  expertise: [
    'Offensive Security & CTF Challenges',
    'Homelab Infrastructure Engineering',
    'Linux Systems & Automation',
    'Local AI & Self-Hosted Tools'
  ],
  email: 'ankitbembalgi@gmail.com',
  github: 'https://github.com/AnkitB1405',
  linkedin: 'https://www.linkedin.com/in/ankit-bembalgi-b65b55297/',
  resumeUrl: '/Ankit_Bembalgi.pdf'
};

export const education = {
  university: 'PES University EC Campus',
  degree:
    'B.Tech in Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
  duration: '2024 - 2028'
};

export const skills = {
  programmingLanguages: ['Python', 'C', 'JavaScript', 'Bash / Shell'],
  webTechnologies: ['HTML5', 'JavaScript'],
  systemsAndInfrastructure: ['Linux', 'Networking', 'Self-hosted services', 'Containerization'],
  developerTools: ['Git', 'VS Code', 'Docker']
};

export const projects = [
  {
    slug: 'linux-log-parser',
    title: 'Linux Log Parser',
    detailTitle: 'Linux Log Parser — Detection Engine',
    featured: true,
    cardDescription:
      'Zero-dependency detection engine: ten Linux log sources normalised into one event stream that fourteen time-windowed detectors read. Scored against public labelled attack corpora at 1.000 alert precision, with two of three corpora never tuned against.',
    description:
      'A finished detection engine that parses ten Linux log sources into one event stream, runs fourteen correlated detectors over it, and proves itself against public labelled attack corpora rather than its own fixtures.',
    technologies: ['Python', 'Linux', 'Detection Engineering', 'Log Parsing', 'SIEM'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A detection engine for a real homelab: ten log sources normalised into a single event stream, read by fourteen detectors that surface brute force, credential compromise, privilege abuse, persistence chains, web and DNS attacks, and container escape.',
          'Pure Python standard library — no dependencies, no framework, no database. It ships with a self-contained HTML dashboard and a collector for deploying onto real hosts. Every threshold in it has the number behind it written next to it.'
        ]
      },
      {
        heading: 'Architecture',
        paragraphs: [
          'Every log line has two authors: the envelope is written by the OS, the message by the application. Separating them means a new machine costs an envelope row and a new application costs a message table — neither costs a parser. Four OS formats are auto-detected from the line itself.',
          'Parsers cover SSH, auth.log, Apache/Nginx, Docker, auditd, DNS, syslog, mail, Suricata and OpenVPN, all routed through one event schema, so no detector can tell which source produced an event. Regex is used for text written for humans, JSON parsing for text written for machines — a choice that paid off when the Suricata parser, written against one host, read 100% of its allowlisted records on three hosts it had never seen.'
        ]
      },
      {
        heading: 'Detection Engine',
        paragraphs: [
          'Fourteen detectors, one file and one concern each, stateless and never calling one another. A shared registry is imported by both the pipeline and the tests, so the two cannot drift.',
          'Detection is time-windowed, never a raw count — five failures ever is normal, five in ten seconds is an attack. Each window is the densest run anywhere in the data, found with two pointers. That matters: the window was once anchored on a file’s last event, and a labelled brute force of 286 failures in 222 seconds went undetected because that file’s last line was 24 hours later.'
        ]
      },
      {
        heading: 'Measured Against Public Corpora',
        paragraphs: [
          'The engine is scored on public labelled attack data, not its own fixtures — and two of the three corpora were deliberately held back. AIT v1.1: 643,442 events, alert precision 1.000. AIT v2.1 (held back): 657,435 events, precision 1.000. Web Server Log Dataset (held back): 223,508 events, precision 0.800.',
          'The useful idea is splitting a miss by its cause. A labelled attack line no parser consumed is a coverage gap — fix a parser. A line parsed but never cited is a detection gap — fix a detector. One blended "recall" number tells you which neither. Score floors are pinned in the repository, because suppression logic twice silently moved the headline number.'
        ]
      },
      {
        heading: 'What the Measurement Found',
        paragraphs: [
          'Each of these was invisible to a passing test suite and surfaced within minutes of pointing the code at data it was not written against.'
        ],
        bullets: [
          '99.90% of Apache lines parsed — and the missing 0.10% was 100% attacks. All 100 failures were XSS or command-injection payloads breaking on an escaped quote. Attack payloads carry quotes; ordinary browsing does not.',
          '1,224 confident events from a file with no SSH in it. The parser captured the process name and ignored it — worse than a parse failure, because a failure is visible.',
          '318,116 alerts from one unremoved session, burying 4,809 correct ones. The fix — a cap of 50 alerts per type — then deleted 1,752 correct answers. Volume is not a defect; duplication is.',
          'A security policy that was only true in one house. "A publickey login means a key nobody installed" is a fact about these machines, not about Linux, and fired high-severity false positives on every foreign corpus. Site policy now lives in one file.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Log parsing and normalization across ten heterogeneous sources into one event schema',
          'Envelope/message separation with four auto-detected OS log formats',
          'Rule-based detection engineering: fourteen independent, correlated detectors',
          'Densest-window analysis with two-pointer scanning and mutually exclusive severity tiers',
          'Evaluation against public labelled corpora, splitting coverage gaps from detection gaps',
          'Alert vs. event precision, step recall, and pinned score floors',
          'Zero-dependency Python — standard library only, SVG charting by hand',
          'Deployment tooling: log-source survey and dry-run auditd/Docker/dnsmasq installer'
        ]
      }
    ],
    media: {
      architecture: {
        src: '/images/logparser-dashboard.webp',
        alt: 'Log Parser dashboard: alert precision and step recall gauges for three corpora, a labelled/parsed/cited breakdown per corpus, counts from the reproducible fixture run, events by source, alerts raised by type, and per-detector alert precision.',
        caption: 'The generated dashboard — one offline HTML file, every chart hand-written SVG. Corpus scores sit at the top (alert precision 1.000 on both AIT sets, 0.800 on the held-back web corpus), then the coverage-versus-detection split, the pinned fixture run at 442 events and 41 alerts, and per-detector precision for each corpus.'
      },
      placeholders: [
        {
          title: 'Detection Pipeline Diagram',
          description: 'Reserved space for the architecture diagram: ten parsers feeding one event stream, fourteen detectors reading it, severity-graded alerts out.',
          imageUrl: ''
        },
        {
          title: 'Dashboard — Light Theme',
          description: 'Reserved space for the same dashboard following the system light preference.',
          imageUrl: ''
        }
      ]
    },
    github: 'https://github.com/AnkitB1405/Linux-Log-Parser'
  },
  {
    slug: 'active-cyber-deception',
    title: 'Active Cyber Deception',
    status: 'in-progress',
    statusLabel: 'In Progress',
    featured: true,
    cardDescription:
      'Deception environment built to attract hostile interaction, capture attacker telemetry from honeypot activity, and feed it into a Wazuh-based monitoring workflow for analysis.',
    description:
      'An in-progress security project using controlled deception infrastructure to observe attacker behaviour and surface it through centralized monitoring.',
    technologies: ['Detection Engineering', 'Honeypots', 'Wazuh', 'SIEM'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Active Cyber Deception explores how exposed decoy systems can be used to study attacker behaviour safely, combining deception, telemetry collection and analysis into one lab workflow that mirrors core defensive operations.'
        ]
      },
      {
        heading: 'Deception & Telemetry',
        paragraphs: [
          'Honeypot-style services present intentionally observable surfaces that attract opportunistic scans, authentication attempts and malicious interaction, while staying isolated from real workloads — high-signal activity without added risk.',
          'Events from the deception layer are forwarded into a Wazuh visibility stack for log analysis and alert-oriented monitoring, turning raw attacker interaction into structured telemetry that supports investigation.'
        ]
      },
      {
        heading: 'Threat Analysis',
        paragraphs: [
          'Collected activity is reviewed for scanning behaviour, repeated source patterns, credential attacks and common probing against exposed services — building familiarity with attacker tradecraft and highlighting which events are worth escalating into stronger detections.',
          'Current work focuses on refining the deception surface and tuning for noise reduction, so the signal reaching the monitoring layer stays useful rather than overwhelming.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Honeypot and deception-environment design with safe exposure boundaries',
          'Wazuh-based log analysis and alert visibility',
          'Telemetry collection from adversarial interaction',
          'Attacker behaviour analysis and detection-worthy signal selection'
        ]
      }
    ],
    github: 'https://github.com/AnkitB1405/Cowrie-Setup'
  },
  {
    slug: 'homelab-infrastructure',
    title: 'Homelab Infrastructure',
    detailTitle: 'Homelab Infrastructure & Self-Hosted Services',
    status: 'in-progress',
    statusLabel: 'In Progress',
    featured: true,
    cardDescription:
      'Self-hosted infrastructure lab running Docker Compose workloads, Samba-backed storage and Tailscale-secured remote access on a resource-constrained Linux host, with an isolated environment for security testing.',
    description:
      'A continuously evolving homelab used to practise infrastructure engineering, self-hosting, container operations and security experimentation through services that support both daily use and controlled testing.',
    technologies: ['Linux', 'Docker', 'Networking', 'Tailscale'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A practical environment for building and operating self-hosted services while strengthening hands-on Linux administration, networking and infrastructure design — part personal platform for storage and hosting, part controlled sandbox for testing changes without touching primary systems.'
        ]
      },
      {
        heading: 'Infrastructure & Networking',
        paragraphs: [
          'A Linux host carries virtualized and containerized workloads separated by purpose, so lab services and day-to-day applications keep clear operational boundaries.',
          'Remote administration runs over a Tailscale mesh VPN, keeping SSH and internal web interfaces reachable from trusted devices without exposing management services to the public internet.'
        ]
      },
      {
        heading: 'Services & Storage',
        paragraphs: [
          'Applications are deployed with Docker Compose files defining multi-service stacks, restart policies, persistent volumes and environment configuration, with Portainer as the management layer for deployment, monitoring and log inspection.',
          'The lab runs Heimdall for service discovery and Immich for self-hosted photo management (with PostgreSQL and Redis), backed by a Samba NAS for centralized file sharing. Because the host runs under real hardware constraints, services are chosen and tuned with attention to memory, storage and overhead — a useful lesson in practical DevOps tradeoffs.'
        ]
      },
      {
        heading: 'Cybersecurity Lab',
        paragraphs: [
          'A virtualized Metasploitable environment is kept for vulnerability testing and safe reproduction of common attack paths, isolated so offensive practice stays contained while the rest of the homelab keeps running as a stable platform.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Docker Compose deployment and multi-service container lifecycle management',
          'Portainer-based stack administration, monitoring and troubleshooting',
          'Tailscale mesh VPN for secure remote access to internal services',
          'Samba NAS configuration and persistent volumes for stateful workloads',
          'Self-hosted Immich stack with PostgreSQL and Redis',
          'Isolated Metasploitable environment for contained security practice',
          'Linux administration, service maintenance and resource optimization'
        ]
      }
    ],
    media: {
      architecture: {
        src: '/images/Homelab_Achitecture.png',
        alt: 'Architecture diagram showing Tailscale-secured remote access to a Linux homelab with Docker services, NAS storage, and an isolated cybersecurity lab.',
        caption: 'High-level architecture of the homelab, showing the remote access path, service layer, storage layer, and isolated security lab components.'
      },
      placeholders: [
        {
          title: 'Portainer Dashboard',
          description: 'Stack and container management across the homelab\u2019s Docker workloads.',
          imageUrl: '/images/portainer_dashboard.png'
        },
        {
          title: 'Tailscale Access',
          description: 'Secure remote connectivity into the homelab over the mesh VPN.',
          imageUrl: '/images/tailscale.png'
        }
      ]
    },
    github: ''
  },
  {
    slug: 'telemetry-collection-system',
    title: 'Telemetry Collection System',
    cardDescription:
      'Distributed telemetry pipeline collecting endpoint data over UDP and TLS, measuring delivery reliability, and building toward centralized observability.',
    description:
      'A systems project covering telemetry end to end: lightweight generation on distributed clients, secure transport, and aggregation and analysis on the server side.',
    technologies: ['Python', 'Networking', 'TLS', 'Observability'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A distributed pipeline that captures system and network data from multiple clients and routes it to a central collector — built to understand observability workflows and the tradeoffs of moving telemetry at scale.'
        ]
      },
      {
        heading: 'Architecture & Transport',
        paragraphs: [
          'Lightweight endpoint components generate telemetry and forward it to a central collector for aggregation and inspection, a structure that leaves room to grow from basic transport into richer processing and dashboards.',
          'UDP is used to explore low-overhead, connectionless transport and the engineering tradeoffs it brings, with TLS support added to understand how secure transport changes deployment complexity and trust boundaries.'
        ]
      },
      {
        heading: 'Reliability & Analysis',
        paragraphs: [
          'Packet loss monitoring and telemetry analysis evaluate how effectively data moves from clients to the collector under varying network conditions — connecting raw transport mechanics to higher-level concerns like data completeness and monitoring confidence.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Client-server telemetry architecture design',
          'UDP-based ingestion and transport tradeoff analysis',
          'TLS-secured communication for distributed systems',
          'Packet loss monitoring and delivery reliability evaluation'
        ]
      }
    ],
    github: 'https://github.com/AnkitB1405/Telemetry-Collection-System'
  },
  {
    slug: 'crop-disease-detection',
    title: 'Crop Disease Detection',
    detailTitle: 'Crop Disease Detection — YOLOv5 Screening Prototype',
    cardDescription:
      'Offline computer-vision app that screens Corn and Grape leaf images through three chained YOLOv5 models — crop identification, disease classification with confidence thresholds, and annotated results with management guidance.',
    description:
      'A computer-vision screening tool that identifies the crop in a leaf photo, detects supported diseases with custom YOLOv5 models, and returns annotated results with confidence scores and guidance.',
    technologies: ['Python', 'Computer Vision', 'YOLOv5', 'PyTorch'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A local screening tool that analyses a photo of a Corn or Grape leaf, determines which crop it is, and checks it against crop-specific disease models to surface likely infections with confidence scores.',
          'It runs entirely offline behind a Streamlit interface, and is intended as a fast first-pass screening aid rather than a replacement for diagnosis by an agronomist. Built during a month-long ML internship at Bluebenz Digitizations.'
        ]
      },
      {
        heading: 'Detection Pipeline',
        paragraphs: [
          'Three custom YOLOv5 models are chained: a crop detector followed by dedicated Corn and Grape disease models. Each upload passes through crop identification first, then routes to the matching disease model so predictions stay specific to the plant in frame.',
          'Detected regions are drawn back onto the original image as bounding boxes, and annotated results are saved automatically for review.'
        ]
      },
      {
        heading: 'Decision Logic & Interface',
        paragraphs: [
          'Crop routing uses a grayscale, Corn-biased rule: if a Corn detection survives the confidence filter the highest-confidence box wins and the Corn model runs, otherwise the image is treated as Grape. Disease models apply thresholds and safe fallbacks — low-confidence or empty detections fall back to a healthy result rather than guessing — and recommendations appear only for genuinely diseased outcomes.',
          'The Streamlit front end handles JPG, JPEG, PNG and WEBP uploads, invalid files, and missing model weights with clear messaging, so the app degrades gracefully instead of crashing. Routing, aliasing and threshold logic are covered by unit tests.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Custom YOLOv5 object-detection models for crop and disease classification',
          'Multi-stage inference pipeline with crop-aware routing',
          'Confidence thresholds, aliasing and safe healthy-state fallbacks',
          'Bounding-box annotation and automated output generation',
          'Streamlit application design with robust upload and error handling',
          'Unit-tested decision logic for reproducible predictions'
        ]
      }
    ],
    github: 'https://github.com/AnkitB1405/Disease-Detection'
  }
];

export const experiments = [
  {
    title: 'CTF Writeups',
    description:
      'Structured notes and future walkthroughs covering web, reverse engineering, binary, and forensics challenges.'
  },
  {
    title: 'Homelab Experiments',
    description:
      'Short logs of infrastructure changes, service deployments, networking tests, and self-hosted tooling experiments.'
  },
  {
    title: 'Security Notes',
    description:
      'A growing knowledge base for concepts, tooling, vulnerabilities, and lessons from hands-on security practice.'
  }
];

export const experiences = [
  {
    organization: 'Bluebenz Digitizations Pvt. Ltd.',
    role: 'Machine Learning Intern',
    period: '08 Jun — 07 Jul 2026',
    kind: 'Internship · 1 month',
    summary:
      'A month-long industry internship in applied computer vision, working under the supervision of Saurabh Paunikar. The engagement shipped an end-to-end crop disease screening prototype: a field photograph goes in, the crop is identified, the matching disease model runs, and a non-technical user gets an annotated readout back.',
    highlights: [
      'Trained and chained three custom YOLOv5 models — a crop detector feeding dedicated Corn and Grape disease models — so a single upload resolves crop type before any diagnosis is attempted.',
      'Wrote the routing and confidence logic that decides which disease model to trust, with thresholds and safe fallbacks so low-certainty frames are never reported as a confident diagnosis.',
      'Delivered the pipeline behind a Streamlit interface with bounding-box annotation and per-disease management recommendations, turning raw model output into an actionable result.'
    ],
    supervisor: 'Saurabh Paunikar',
    project: { slug: 'crop-disease-detection', label: 'Crop Disease Detection' }
  }
];

export const awards = [
  {
    title: 'Python (Basic)',
    organization: 'HackerRank',
    year: '2024',
    earnedOn: '24 Dec 2024',
    credentialId: '9899F4144171',
    description: 'Passed the HackerRank skill certification test for Python (Basic).',
    imageUrl: '/download.png'
  }
];

export const seo = {
  home: {
    title: 'Ankit Bembalgi | Aspiring Cybersecurity Analyst',
    description:
      'Portfolio website of Ankit Bembalgi showcasing projects, homelab experiments, cybersecurity interests, and technical work.'
  },
  projects: {
    title: 'Projects | Ankit Bembalgi',
    description:
      'Detailed project breakdowns covering homelab infrastructure, telemetry systems, cybersecurity experimentation, and technical exploration.'
  }
};
