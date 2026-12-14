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
    slug: 'homelab-infrastructure',
    title: 'Homelab Infrastructure',
    detailTitle: 'Homelab Infrastructure & Self-Hosted Services',
    status: 'in-progress',
    statusLabel: 'In Progress',
    featured: true,
    cardDescription:
      'Self-hosted infrastructure lab built for Docker Compose workloads, Samba-backed storage, secure Tailscale access, and isolated cybersecurity testing on a resource-conscious Linux setup. Used to run practical services like Immich and Heimdall while supporting hands-on Linux administration, networking, and lab-based security experimentation.',
    description:
      'A continuously evolving homelab used to practice infrastructure engineering, self-hosting, container operations, and security experimentation through real services that support both daily use and controlled testing.',
    technologies: ['Linux', 'Docker', 'Networking', 'Tailscale'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'This homelab serves as a practical environment for building and operating self-hosted services while strengthening hands-on experience in Linux administration, networking, and infrastructure design.',
          'It is used both as a personal platform for storage and service hosting and as a controlled sandbox for testing operational changes, new tools, and security-focused workflows without affecting primary systems.'
        ]
      },
      {
        heading: 'Infrastructure & Networking',
        paragraphs: [
          'The environment is organized around a Linux-based host with virtualized and containerized workloads separated by purpose. Virtual machines and lab services are maintained alongside day-to-day self-hosted applications so each part of the environment can be managed with clearer operational boundaries.',
          'Remote administration is handled through a Tailscale mesh VPN for secure remote access, allowing SSH and internal web interfaces to remain reachable from trusted devices without directly exposing management services to the public internet.'
        ]
      },
      {
        heading: 'Containerization & Service Management',
        paragraphs: [
          'Applications are deployed using Docker Compose deployment files that define multi-service stacks, restart policies, persistent volumes, and environment-specific configuration. This makes the homelab easier to reproduce, maintain, and recover after changes.',
          'Portainer is used as an operational management layer for stack deployment, container monitoring, log inspection, and lifecycle administration, making it easier to track service state during iterative testing and upgrades.'
        ]
      },
      {
        heading: 'Self-Hosted Cloud & Media',
        paragraphs: [
          'The lab includes Heimdall for service discovery and dashboard access, along with Immich as a self-hosted photo management platform deployed with PostgreSQL and Redis. Persistent volumes and container data management are used to preserve media libraries, application state, and database data across restarts and updates.',
          'A Samba network-attached storage (NAS) configuration provides centralized file sharing across local devices, giving the environment practical utility beyond experimentation while reinforcing storage and permission management concepts.'
        ]
      },
      {
        heading: 'Cybersecurity Lab',
        paragraphs: [
          'A virtualized vulnerable environment based on Metasploitable is maintained for vulnerability testing, exploitation practice, and safe reproduction of common attack paths in an isolated setting.',
          'This separation allows offensive security practice to remain contained while the rest of the homelab continues to operate as a stable self-hosted environment.'
        ]
      },
      {
        heading: 'System Administration & DevOps',
        paragraphs: [
          'Operating the lab involves routine service troubleshooting, Compose updates, volume mapping, storage planning, network validation, and basic backup awareness. These tasks make the homelab a practical platform for learning repeatable operations rather than only one-time setup work.',
          'Because the host runs under hardware constraints, services are selected and tuned with attention to memory usage, storage footprint, and overall system overhead. That resource-aware approach has been especially useful for learning practical DevOps tradeoffs in a realistic environment.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Docker Compose deployment and multi-service container lifecycle management',
          'Portainer-based stack administration, monitoring, and troubleshooting',
          'Tailscale mesh VPN for secure remote access to internal services',
          'Samba network-attached storage (NAS) configuration for centralized file sharing',
          'Self-hosted photo management platform (Immich) with PostgreSQL and Redis',
          'Persistent volumes and container data management for stateful workloads',
          'Virtualized vulnerable environment (Metasploitable) for cybersecurity practice',
          'Linux systems administration, service maintenance, and resource optimization'
        ]
      },
      {
        heading: 'Summary',
        paragraphs: [
          'Overall, the homelab functions as both a personal infrastructure platform and a technical learning environment, combining self-hosting, networking, storage, and cybersecurity experimentation in one hands-on system.'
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
          title: 'Portainer Dashboard Screenshot',
          description: 'Reserved space for a future screenshot of Portainer stack and container management.',
          imageUrl: '/images/portainer_dashboard.png'
        },
        {
          title: 'Tailscale Access Screenshot',
          description: 'Reserved space for a future screenshot showing secure remote connectivity into the homelab.',
          imageUrl: '/images/tailscale.png'
        }
      ]
    },
    github: ''
  },
  {
    slug: 'active-cyber-deception',
    title: 'Active Cyber Deception',
    status: 'in-progress',
    statusLabel: 'In Progress',
    featured: true,
    cardDescription:
      'Cyber deception environment designed to attract hostile interaction, capture attacker telemetry from honeypot activity, and feed security events into a Wazuh-based monitoring and analysis workflow. Built to study reconnaissance, intrusion attempts, and adversary behavior through controlled exposure and centralized log visibility.',
    description:
      'An in-progress security project focused on using controlled deception infrastructure to observe attacker behavior, generate actionable telemetry, and study how adversarial activity can be surfaced through centralized monitoring.',
    technologies: ['Detection Engineering', 'Honeypots', 'Wazuh', 'SIEM'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Active Cyber Deception explores how exposed decoy systems can be used to study attacker behavior in a controlled environment while improving visibility into common reconnaissance and exploitation patterns.',
          'The project is designed to combine deception, telemetry collection, and security analysis into a practical lab workflow that mirrors core defensive operations concepts.'
        ]
      },
      {
        heading: 'Deception Infrastructure',
        paragraphs: [
          'The environment uses honeypot-style services and intentionally observable surfaces to attract opportunistic scans, authentication attempts, and malicious interaction while remaining isolated from normal workloads.',
          'This controlled setup makes it possible to collect high-signal activity from hostile traffic without introducing unnecessary risk into other systems.'
        ]
      },
      {
        heading: 'Telemetry & Detection',
        paragraphs: [
          'Security events generated by the deception layer are forwarded into a Wazuh-based visibility stack for log analysis, event review, and alert-oriented monitoring.',
          'The focus is on understanding how raw attacker interactions can be transformed into structured telemetry that supports investigation and detection engineering.'
        ]
      },
      {
        heading: 'Threat Analysis Workflow',
        paragraphs: [
          'Collected activity is reviewed for scanning behavior, repeated source patterns, credential attack attempts, and common probing techniques seen against exposed services.',
          'This analysis-first approach helps build familiarity with attacker tradecraft while also highlighting which events are worth escalating into stronger detections or enriched alerting logic.'
        ]
      },
      {
        heading: 'Operational Engineering',
        paragraphs: [
          'Building the project requires attention to safe exposure boundaries, log routing, service tuning, and noise reduction so the resulting telemetry remains useful rather than overwhelming.',
          'Because the project is still in progress, the current emphasis is on refining the deception surface and improving the quality of the signals sent to the monitoring layer.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Honeypot and deception-environment design',
          'Wazuh-based log analysis and alert visibility',
          'Telemetry collection from adversarial interaction',
          'Threat activity review and attacker behavior analysis',
          'Security monitoring workflow design in a controlled lab environment'
        ]
      },
      {
        heading: 'Summary',
        paragraphs: [
          'This project ties together deception, event collection, and security analysis to create a practical environment for understanding how attackers behave and how defenders can capture that behavior in useful telemetry.'
        ]
      }
    ],
    github: 'https://github.com/AnkitB1405/Cowrie-Setup'
  },
  {
    slug: 'linux-log-parser',
    title: 'Linux Log Parser',
    detailTitle: 'Linux Log Parser \u2014 Detection Engine',
    featured: true,
    cardDescription:
      'Zero-dependency detection engine for a Linux homelab: ten log sources normalised into one event stream that fourteen time-windowed detectors read. Scored against 1.5M labelled events from public attack corpora \u2014 alert precision 1.000 on both AIT datasets, two of three corpora never tuned against \u2014 with a self-contained HTML dashboard and a collector for real machines.',
    description:
      'A finished detection engine that parses ten Linux log sources into one normalised event stream, runs fourteen correlated detectors over it, and proves itself against public labelled attack corpora rather than its own fixtures.',
    technologies: ['Python', 'Linux', 'Detection Engineering', 'Log Parsing', 'SIEM'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Linux Log Parser is a detection engine built for a real homelab: ten log sources are normalised into a single event stream, and fourteen independent detectors read that stream to surface brute force, credential compromise, privilege abuse, persistence chains, web and DNS attacks, and container escape.',
          'It is pure Python standard library \u2014 no dependencies, no framework, no database, no build step. The entire pipeline runs from a clone with `python3 main.py`, and the dashboard opens from disk as a single HTML file.',
          'The project is complete and measured. What makes it worth reading is not that it detects things, but that every threshold in it has the number behind it written next to it, and several rules exist as a documented refusal \u2014 recall left on the table because buying it would have cost precision.'
        ]
      },
      {
        heading: 'Two Authors Per Line',
        paragraphs: [
          'The single idea the whole engine rests on: every log line has two authors. The envelope \u2014 timestamp, host, process \u2014 is written by the operating system; the message after it is written by the application. The two halves change independently.',
          'Separating them means a new machine costs an envelope row and a new application costs a message table, and neither costs a parser. The envelope reader handles four OS formats (RFC 3339, RFC 5424, classic BSD syslog, and journald short-full), auto-detected from the line itself, with priority prefix, facility/severity token and hostname all optional across every format.',
          'Everything then routes through one `create_event()` schema, so no detector can tell which source produced an event. That is what made the tenth source cost a pattern table instead of a rewrite.'
        ]
      },
      {
        heading: 'Ten Sources, One Event',
        paragraphs: [
          'Parsers cover SSH, auth.log, Apache/Nginx access logs, Docker events, auditd, DNS queries, syslog, mail (Exim), Suricata IDS output, and OpenVPN \u2014 together answering who got in, who tried, what ran after a break-in, and what left the network.',
          'The strategy is chosen per source rather than applied uniformly: regex for text written to be read by humans, `json.loads` for text written to be parsed by machines. The Docker and Suricata parsers deliberately do not use regex \u2014 and that choice was measurable. The Suricata parser, written against one host, read 100% of its allowlisted records on three hosts it had never seen, including a signature the tuned host never produced. There is no pattern to overfit.'
        ]
      },
      {
        heading: 'Fourteen Detectors',
        paragraphs: [
          'One file each, one concern each, stateless across runs, and none calls another. A shared registry holds the list and is imported by both the pipeline and the test suite, so the two cannot drift.',
          'Detection is time-windowed, never a raw count \u2014 five failures ever is normal, five in ten seconds is an attack. Each window is the densest run anywhere in the data, found with two pointers. That is not a detail: the window used to be anchored on the file\u2019s last event, and a labelled brute force of 286 failures in 222 seconds went entirely undetected because that file\u2019s last line was 24 hours later.',
          'Severity bands are ordered highest-first and mutually exclusive in a table per detector. Three separate bugs in this project were non-exclusive tiers.'
        ],
        bullets: [
          'bruteforce \u2014 fast and slow brute force, root targeting by trust tier, PAM correlation',
          'credential_compromise \u2014 a failure burst then a success on the same user and address',
          'behavior / session_anomaly \u2014 patterned activity across sliding windows; sessions opening and closing within seconds',
          'auth_anomaly / privilege_anomaly \u2014 a login by a method these hosts never use; sudo abuse, credential spray, backdoor accounts',
          'post_exploitation / persistence \u2014 a service account running anything interactive; chains of install mechanisms (key, cron job, unit, account, group)',
          'web_anomaly / dns_anomaly \u2014 scanning, SQLi/RCE/XSS/traversal payloads, 5xx bursts; exfiltration via stuffed labels, subdomain enumeration',
          'service_anomaly / vpn_anomaly \u2014 units that will not stay up, read from systemd\u2019s own failure signal; a known account\u2019s first session from a new address',
          'container_anomaly / container_escape \u2014 `docker exec` into a running container; containers configured with a route onto the host'
        ]
      },
      {
        heading: 'How It Is Measured',
        paragraphs: [
          'The engine is scored against public labelled attack corpora, not against its own test fixtures \u2014 and two of the three corpora were deliberately held back and never tuned on. AIT Log Data Set v1.1: 643,442 events, 110 alerts, alert precision 1.000, step recall 0.678. AIT v2.1 (held back): 657,435 events, 12 alerts, precision 1.000, recall 0.810. Web Server Log Dataset (held back): 223,508 events, 10 alerts, precision 0.800, recall 0.900.',
          'The signature idea is splitting a miss by its cause. A labelled attack line that no parser consumed is a coverage ceiling \u2014 fix a parser. A line that was parsed but no detector mentioned is a detection gap \u2014 fix a detector. Same missed attack, completely different fix, and one blended "recall" number tells you which neither.',
          'Precision splits the same way. Alert precision \u2014 the fraction of alerts citing at least one labelled attack line \u2014 is what an analyst actually experiences; event precision is flattered by a single alert citing ten thousand lines. Both are reported and alert precision is the headline. Score floors are pinned in the repository, because suppression logic twice silently moved the headline number and both times it was caught by hand, weeks later.',
          'Fetching the corpora is itself part of the engineering: the 3.4 GB AIT archive is read over HTTP range requests, so the file index costs 0.2 MB instead of 3,405 MB and single members are inflated from their recorded offsets.'
        ]
      },
      {
        heading: 'What the Measurement Found',
        paragraphs: [
          'Every one of these was invisible to a passing test suite and surfaced within minutes of pointing the code at data it was not written against. They are the real argument for the evaluation harness.'
        ],
        bullets: [
          '99.90% of Apache lines parsed \u2014 and the missing 0.10% was 100% attacks. Of 100,445 real lines the web parser failed on 100, every one an XSS or command-injection payload failing on an escaped quote inside the request field. Attack payloads carry quotes; ordinary browsing does not.',
          '1,224 confident events from a file with no SSH in it. The SSH parser captured the process name and ignored it, so a real auth.log of cron and Dovecot traffic produced 1,224 events labelled SSH \u2014 worse than a parse failure, because a failure is visible.',
          '318,116 alerts from one line that never ran. A detector read the open session it needed but never removed it, so every close re-matched every open still in the list \u2014 98.5% of all output, burying 4,809 correct alerts.',
          'The fix for that flood then deleted 1,752 correct answers. A cap of 50 alerts per type made flooding impossible and also discarded 1,802 distinct, correctly-citing alerts down to 50. Volume is not a defect; duplication is. The cap is gone and collapsing identical findings does the work.',
          'A security policy that was only true in one house. These machines run password authentication only, so a successful publickey login means a key nobody installed \u2014 written as a fact about Linux rather than a choice about this fleet, it produced a confident high-severity false positive on every corpus it was not written for. Site policy now lives in one file.',
          'Every failed PAM authentication was typed as a success. auditd wraps the payload in quotes, so the closing quote was never stripped and `res=failed` never equalled failed. Found by building the first consumer of those events \u2014 nothing had ever read them.',
          'The detector meant to find unstable services found none of them. Its density bands raised 9 alerts on real syslog, 4 of them high, and named none of the 3 units that had actually failed. It now uses systemd\u2019s own failure result and restart counter instead.'
        ]
      },
      {
        heading: 'Dashboard & Deployment',
        paragraphs: [
          'A dashboard generator writes a single self-contained HTML file that opens from disk \u2014 no server, no network, no build step. Every chart is SVG written by the generator itself, for the same reason the engine has no requirements file. It reads whatever evaluation runs are present, omits the rest, and follows the system light/dark preference.',
          'A collector and installer ship for running the engine against a real machine: the collector surveys all ten sources and reports what it cannot read, and the installer configures the three that log nothing until they are told to (auditd rules, Docker event capture, dnsmasq query logging). The installer is a dry run by default.',
          'Collection is a deliberate separate step rather than part of the pipeline, for a measured reason. Three machines \u2014 a laptop, an always-on homelab and a Metasploitable VM \u2014 could not between them approach the volume or variety of a public corpus; one AIT host alone carried 12.4 GB of auditd across 59.5 million lines. More importantly, local logs carry no labels, so they can show what the engine read and what fired but never whether it was right.'
        ]
      },
      {
        heading: 'Testing & Reproducibility',
        paragraphs: [
          'Ten checks, plain asserts, no framework, pinning 442 events to 41 alerts. The source list is imported from the pipeline rather than restated \u2014 an earlier version kept its own list and silently stopped covering four of nine parsers, with nothing failing.',
          'Each check pins a bug that actually shipped, which is the reason to read them rather than just run them: the 100 unparsed Apache attack lines, year-less timestamps landing in 1900, timezone-aware minus naive raising TypeError inside detectors that all subtract timestamps, 5,000 identical alerts collapsing to one row while 5,076 distinct ones are all kept, and local site policy going silent on a foreign log.',
          'Eight of the ten fixtures are real captures. The SSH fixture is synthetic and was written alongside its parser, so it agrees with it by construction and cannot falsify it \u2014 which is precisely why the corpus evaluation exists.'
        ]
      },
      {
        heading: 'Where It Goes Next',
        paragraphs: [
          'The engine is complete and measured as it stands; what remains are deliberate next steps rather than gaps. Historical retention is the first \u2014 outputs are rebuilt every run, so nothing is compared across time, and that single dependency sits under a live operational dashboard, lateral-movement detection, and any trend analysis.',
          'Beyond it: streaming rather than batch (the whole corpus is held in memory today, putting the practical ceiling near 5M events per run), a detector that consumes the IDS events the Suricata parser already produces, multi-host correlation so an attacker moving between machines is one finding instead of two, and deriving trust tiers from the host\u2019s own routing table instead of static ranges.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Log parsing and normalization across ten heterogeneous sources into one event schema',
          'Envelope/message separation with four auto-detected OS log formats',
          'Rule-based detection engineering: fourteen independent, correlated detectors',
          'Densest-window analysis with two-pointer scanning over sliding time windows',
          'Mutually exclusive, tiered severity scoring and alert deduplication',
          'Evaluation against public labelled corpora, splitting coverage gaps from detection gaps',
          'Alert vs. event precision, step recall, and pinned score floors in CI-style checks',
          'HTTP range requests to read selected members from a 3.4 GB remote archive',
          'Zero-dependency Python engineering \u2014 standard library only, SVG charting by hand',
          'Deployment tooling: log-source survey, auditd/Docker/dnsmasq configuration, dry-run installer'
        ]
      },
      {
        heading: 'Summary',
        paragraphs: [
          'Linux Log Parser turns noisy Linux logs into normalised events and correlated, severity-graded detections \u2014 a homegrown SIEM core built on standard library Python alone. Its real contribution is the measurement discipline around it: scored against 1.5 million labelled events from corpora it was mostly never tuned against, with every threshold justified by a number and every refusal written down.'
        ]
      }
    ],
    media: {
      placeholders: [
        {
          title: 'Detection Pipeline Diagram',
          description: 'Reserved space for the architecture diagram: ten parsers feeding one normalised event stream, fourteen detectors reading it, and the severity-graded alerts that come out.',
          imageUrl: ''
        },
        {
          title: 'Dashboard \u2014 Light Theme',
          description: 'Reserved space for the generated dashboard overview: corpus scores, alert breakdown, and per-detector output, rendered as hand-written SVG in a single offline HTML file.',
          imageUrl: ''
        },
        {
          title: 'Dashboard \u2014 Dark Theme',
          description: 'Reserved space for the same dashboard following the system dark preference.',
          imageUrl: ''
        },
        {
          title: 'Corpus Evaluation Output',
          description: 'Reserved space for a capture of the scoring harness: alert precision, step recall, and the pinned floors that fail the run if a score silently drops.',
          imageUrl: ''
        }
      ]
    },
    github: 'https://github.com/AnkitB1405/Linux-Log-Parser'
  },
  {
    slug: 'telemetry-collection-system',
    title: 'Telemetry Collection System',
    cardDescription:
      'Distributed telemetry pipeline for collecting endpoint data over UDP and TLS, measuring delivery reliability, and building toward centralized observability, transport analysis, and future dashboard visibility. Focused on lightweight client-server collection, secure transport design, and understanding how telemetry systems behave under real network conditions.',
    description:
      'A systems project centered on understanding telemetry collection end to end, from lightweight data generation on distributed clients to secure transport, aggregation, and analysis on the server side.',
    technologies: ['Python', 'Networking', 'TLS', 'Observability'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'The Telemetry Collection System is focused on building a distributed pipeline that captures system and network data from multiple clients and routes it to a central service for analysis.',
          'The project is intended to strengthen practical understanding of observability workflows, network-aware system design, and the tradeoffs involved in moving telemetry at scale.'
        ]
      },
      {
        heading: 'Collection Architecture',
        paragraphs: [
          'The design follows a client-server architecture where lightweight endpoint components generate telemetry and forward it to a central collector for aggregation and inspection.',
          'This structure provides a clean foundation for expanding from basic transport and parsing into richer telemetry processing and dashboard-driven visibility.'
        ]
      },
      {
        heading: 'Transport & Security',
        paragraphs: [
          'UDP is used to explore low-overhead telemetry transport and the engineering tradeoffs that come with connectionless communication. TLS support is being incorporated to understand how secure transport affects deployment complexity and trust boundaries.',
          'Working through these protocol choices has been useful for comparing efficiency, reliability, and operational safety in a distributed telemetry pipeline.'
        ]
      },
      {
        heading: 'Analytics & Reliability',
        paragraphs: [
          'The system includes packet loss monitoring and telemetry analysis to evaluate how effectively data is moving from clients to the collector under varying network conditions.',
          'That focus on delivery behavior helps connect raw transport mechanics with higher-level observability concerns such as data completeness, confidence, and monitoring quality.'
        ]
      },
      {
        heading: 'Engineering Focus',
        paragraphs: [
          'The project is being built incrementally, with emphasis on transport handling, secure communication, central processing, and future visualization layers.',
          'This staged approach makes it easier to validate each part of the telemetry path while keeping the architecture open for later expansion into dashboards and richer analytics.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Client-server telemetry architecture design',
          'UDP-based ingestion and transport tradeoff analysis',
          'TLS-enabled secure communication for distributed systems',
          'Packet loss monitoring and telemetry reliability evaluation',
          'Centralized observability workflow design'
        ]
      },
      {
        heading: 'Summary',
        paragraphs: [
          'Overall, this project is a hands-on study of how telemetry systems are built, secured, and evaluated, with a strong focus on transport behavior, centralized analysis, and observability-oriented engineering.'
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
      'Local computer-vision app that screens Corn and Grape leaf images using three custom YOLOv5 models, routing each upload through crop identification, disease classification with confidence thresholds, bounding-box annotation, and practical management recommendations. Built as an offline screening prototype with a Streamlit interface and a tested decision pipeline.',
    description:
      'A computer-vision screening tool that identifies the crop in a leaf photo, detects supported diseases with custom YOLOv5 models, and returns annotated results with confidence scores and management guidance.',
    technologies: ['Python', 'Computer Vision', 'YOLOv5', 'PyTorch'],
    detailSections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Crop Disease Detection is a local screening tool that analyzes a photo of a Corn or Grape leaf, determines which crop it is, and checks it against crop-specific disease models to surface likely infections with confidence scores.',
          'It runs entirely offline through a Streamlit interface and is intended as a fast first-pass screening aid, not a replacement for diagnosis by an agronomist or agricultural extension professional.'
        ]
      },
      {
        heading: 'Detection Pipeline',
        paragraphs: [
          'The application chains three custom YOLOv5 models: a crop detector followed by dedicated Corn and Grape disease models. Each uploaded image is first passed through crop identification, then routed to the matching disease model so predictions stay specific to the plant in frame.',
          'Detected regions are drawn back onto the original image as YOLO bounding boxes, and annotated results are saved automatically for later review.'
        ]
      },
      {
        heading: 'Decision Logic',
        paragraphs: [
          'Crop routing uses a grayscale, Corn-biased detection rule: if a Corn detection survives the confidence filter, the highest-confidence box is used and the Corn disease model runs; otherwise the image is treated as Grape.',
          'Disease models apply confidence thresholds and safe fallbacks — low-confidence or empty detections fall back to a healthy result rather than guessing — and management recommendations are shown only for genuinely diseased outcomes.'
        ]
      },
      {
        heading: 'Interface & Reliability',
        paragraphs: [
          'A Streamlit front end handles JPG, JPEG, PNG, and WEBP uploads, invalid-file handling, and clear messaging when a model weight is missing, so the app degrades gracefully instead of crashing.',
          'The routing, aliasing, and threshold logic is covered by focused unit tests, keeping the disease-decision behavior predictable as models are swapped or retrained.'
        ]
      },
      {
        heading: 'Key Skills & Technologies',
        bullets: [
          'Custom YOLOv5 object-detection models for crop and disease classification',
          'Multi-stage inference pipeline with crop-aware routing',
          'Confidence thresholds, aliasing, and safe healthy-state fallbacks',
          'Bounding-box annotation and automated output generation',
          'Streamlit application design with robust upload and error handling',
          'Unit-tested decision logic for reproducible predictions'
        ]
      },
      {
        heading: 'Summary',
        paragraphs: [
          'The project brings computer vision, model routing, and practical UX together into a self-contained screening tool that turns a single leaf photo into an annotated, confidence-scored result with actionable guidance.'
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
