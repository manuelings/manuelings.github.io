export const links = {
  linkedin: "https://www.linkedin.com/in/manuelgraterol/",
  github: "https://github.com/manuelings",
  musicPlayer: "https://github.com/manuelings/expo-music-player",
} as const;

export const experience = [
  {
    company: "Exologic LLC",
    location: "Remote",
    roles: [
      {
        title: "IT & Cybersecurity Intern",
        dates: "May 2026 – Present",
        status: "Current",
        tools: ["Ubuntu Linux", "GitHub Dependabot", "Datadog"],
        details: [
          "Assist with Ubuntu VPS setup and maintenance and update software dependencies to address GitHub Dependabot alerts.",
          "Verify VPN connectivity and IP allowlisting and assist with web application security testing, QA, and basic Datadog monitoring.",
          "Document findings, submit tickets and bug reports for developer review, and assist with internal IT support.",
        ],
      },
    ],
  },
  {
    company: "HughesNet",
    location: "Fort Lauderdale, FL",
    roles: [
      {
        title: "VSAT Installer Support Specialist",
        dates: "May 2022 – May 2023",
        status: "Promotion",
        tools: ["VSAT", "VMware", "Routers & switches"],
        details: [
          "Promoted to advanced support for VSAT field installers. Diagnosed connectivity issues across satellite modems, routers, switches, and wireless devices.",
          "Monitored satellite systems, used VMware-based tools to configure and reset modems remotely, and escalated service issues.",
        ],
      },
      {
        title: "Technical Support Specialist",
        dates: "Aug 2020 – May 2022",
        status: null,
        tools: ["Active Directory", "Salesforce CRM", "SAP"],
        details: [
          "Resolved hardware, software, and network issues and handled service monitoring, tickets, and escalations in Salesforce CRM.",
          "Managed Active Directory accounts and permissions, supported SAP users, and contributed to internal troubleshooting documentation.",
        ],
      },
    ],
  },
] as const;

export const education = [
  {
    date: "Conferral pending",
    degree: "B.S. in Cybersecurity",
    school: "Bellevue University",
    note: "Degree coursework completed",
  },
  {
    date: "Jan 2023",
    degree: "Computer Systems and Information Technology",
    school: "Sheridan Technical College",
    note: "900-hour program certificate",
  },
  {
    date: "May 2019",
    degree: "Telecommunications Engineering",
    school: "Universidad Rafael Urdaneta",
    note: "Bachelor’s degree",
  },
] as const;

export const credentials = [
  {
    date: "Sep 2018 – Sep 2021",
    title: "Cisco Certified Network Associate (CCNA)",
    issuer: "Cisco",
    status: "Expired certification",
    kind: "expired",
  },
  {
    date: "Sep 2018",
    title: "Cisco CCNA 1: Introduction to Networks",
    issuer: "Universidad Rafael Belloso Chacín",
    status: "Training course completion · 72 hours",
    kind: "training",
  },
] as const;

export const skills = [
  {
    title: "Cybersecurity & Vulnerability Assessment",
    icon: "shield",
    evidence: [
      {
        context: "Exologic LLC · Professional",
        kind: "professional",
        detail: "Remediate dependency alerts and assist with web application security and QA testing.",
        tools: ["GitHub Dependabot", "Web application QA"],
      },
      {
        context: "Bellevue University · Cybersecurity labs",
        kind: "academic",
        detail: "Reviewed lab vulnerability findings and recommended remediation.",
        tools: ["Nmap", "OpenVAS/GVM"],
      },
    ],
  },
  {
    title: "Networking & Telecommunications",
    icon: "network",
    evidence: [
      {
        context: "HughesNet · Professional",
        kind: "professional",
        detail: "Diagnosed connectivity issues between field equipment and satellite networks.",
        tools: ["VSAT", "Routers & switches", "Wireless devices"],
      },
    ],
  },
  {
    title: "Digital Forensics & Incident Response",
    icon: "search",
    evidence: [
      {
        context: "Bellevue University · Cybersecurity labs",
        kind: "academic",
        detail: "Examined Windows Registry artifacts and documented detection gaps in controlled exercises. Used hashes to check evidence consistency in separate file and packet-capture investigations.",
        tools: ["FTK Imager", "Registry Viewer", "Evidence hashing"],
      },
    ],
  },
  {
    title: "Operating Systems & Infrastructure",
    icon: "server",
    evidence: [
      {
        context: "Exologic LLC · Professional",
        kind: "professional",
        detail: "Assist with Linux infrastructure maintenance, connectivity checks, and basic monitoring.",
        tools: ["Ubuntu Linux", "VPS", "VPN", "IP allowlisting", "Datadog"],
      },
    ],
  },
  {
    title: "Enterprise IT Tools",
    icon: "tools",
    evidence: [
      {
        context: "HughesNet · Professional",
        kind: "professional",
        detail: "Supported account administration, application users, ticketing, and remote modem configuration.",
        tools: ["Active Directory", "Salesforce CRM", "SAP", "VMware"],
      },
    ],
  },
  {
    title: "Programming & Scripting",
    icon: "code",
    evidence: [
      {
        context: "Coursework · Fundamentals",
        kind: "coursework",
        detail: "Coursework in scripting and database fundamentals.",
        tools: ["Python", "Bash", "SQL"],
      },
    ],
  },
  {
    title: "Security Frameworks & Methods",
    icon: "layers",
    evidence: [
      {
        context: "Bellevue University · Cybersecurity labs",
        kind: "academic",
        detail: "Used NIST guidance to document risks and detection gaps and consulted vulnerability references to assess findings.",
        tools: ["NIST CSF", "CVE/NVD"],
      },
    ],
  },
] as const;
