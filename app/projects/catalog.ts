import type { IconName } from "../components/Icons";
import { evidenceVisuals, type EvidenceVisual } from "./evidence";

export type Project = {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly categoryIcon: IconName;
  readonly coursework: string;
  readonly featured: boolean;
  readonly summary: string;
  readonly toolsLabel: string;
  readonly tools: readonly string[];
  readonly scope: string;
  readonly evidenceHeading: "Findings and recommendations" | "Findings" | "Training outcomes" | "Findings and proposed controls" | "Deliverables" | "Written work and lab objectives" | "Planned procedures";
  readonly evidence: readonly { readonly label: string; readonly detail: string }[];
  readonly limitations: readonly string[];
  readonly lessons: string;
  readonly visual: EvidenceVisual;
  readonly riskBreakdown?: readonly { readonly severity: "Critical" | "High" | "Moderate"; readonly count: number }[];
};

export const projects: readonly Project[] = [
  {
    slug: "network-penetration-testing",
    visual: evidenceVisuals["network-penetration-testing"],
    title: "Internal Network Penetration Testing & Risk Assessment",
    category: "Offensive security / Vulnerability management",
    categoryIcon: "shield",
    coursework: "Penetration Testing and Incident Response · 2026",
    featured: true,
    summary: "I consolidated a semester of authorized virtual-lab testing into a final risk assessment for a fictional research organization. The report connects technical weaknesses with confidentiality, operational continuity, and remediation priorities.",
    toolsLabel: "Controlled lab tools and references",
    tools: ["Kali Linux", "Nmap", "OpenVAS/GVM", "Metasploit", "CVE/NVD"],
    scope: "I reviewed scanner observations, access controls, and host configuration in an internal network training environment. The course’s qualitative impact and likelihood matrix guided the risk ratings. The report distinguishes scanner observations from results validated on a separately assigned training clone.",
    evidenceHeading: "Findings and recommendations",
    evidence: [
      { label: "Critical", detail: "Unsupported systems, remote-code-execution exposure reviewed in the separate lab, weak or reused credentials, and excessive access to simulated sensitive files." },
      { label: "High", detail: "Anonymous file-sharing session exposure and gaps in host audit visibility." },
      { label: "Moderate", detail: "A disabled host firewall profile, legacy TLS and certificate concerns, and potential cleartext web traffic." },
      { label: "Recommended priorities", detail: "Migrate or isolate legacy systems, patch exposed services, retire unnecessary legacy protocols, rotate affected credentials, tighten access by role, and improve event visibility." },
    ],
    limitations: [
      "Validation on the training clone did not establish compromise of the original hosts or an entire domain. Some attempted share access was denied.",
      "TLS and HTTP conditions came from scanner observations. Interception, external testing, production impact, and a remediation retest were not demonstrated.",
    ],
    lessons: "Risk ratings should reflect operational impact and evidence quality. Assign owners and deadlines for remediation and repeat the scans and access reviews after fixes are applied.",
    riskBreakdown: [{ severity: "Critical", count: 4 }, { severity: "High", count: 2 }, { severity: "Moderate", count: 3 }],
  },
  {
    slug: "windows-digital-forensics",
    visual: evidenceVisuals["windows-digital-forensics"],
    title: "Windows & Network Digital Forensics Investigation",
    category: "Digital forensics / DFIR",
    categoryIcon: "search",
    coursework: "Cyber Investigations · 2026",
    featured: true,
    summary: "I examined supplied forensic images and network evidence in separate academic investigations, documenting evidence handling and separating artifact observations from conclusions the evidence could not support.",
    toolsLabel: "Coursework tools and methods",
    tools: ["FTK Imager", "Registry Viewer", "Wireshark", "Evidence hashing"],
    scope: "Three separate exercises covered file-format analysis, examination of Windows Registry artifacts, and comparison of supplied email-header information with observed network traffic.",
    evidenceHeading: "Findings",
    evidence: [
      { label: "File investigation", detail: "Matching pre- and post-examination hashes supported image consistency. I identified text and archive formats that differed from their filename extensions." },
      { label: "Registry investigation", detail: "Application and execution-related artifacts supported observations about application use. Stored URL entries did not establish a complete browsing history or successful visits." },
      { label: "Network investigation", detail: "The original capture hashes matched. The exercise documented network activity associated with supplied email-header information and observed encrypted traffic." },
    ],
    limitations: [
      "Registry lab hashes and independent clock validation were not recorded. The file and capture hash checks establish consistency for those exercises, with authenticity and completeness outside the conclusions.",
      "The capture did not establish sender identity, delivery, or encrypted message content.",
    ],
    lessons: "Preserve originals, verify working evidence where possible, and document unavailable checks. Corroborate artifact observations with independent logs or original message records before making attribution claims.",
  },
  {
    slug: "web-application-security",
    visual: evidenceVisuals["web-application-security"],
    title: "OWASP Web Application Security Labs",
    category: "Application security",
    categoryIcon: "code",
    coursework: "Web Application Security",
    featured: false,
    summary: "I completed two guided TryHackMe OWASP training rooms on identity, access control, and web application design. My coursework report documents observations and defensive recommendations.",
    toolsLabel: "Training platform and framework",
    tools: ["TryHackMe", "OWASP Top 10 (2025 course material)"],
    scope: "I observed behavior and reviewed logs in authorized training applications. The report records successful and unsuccessful attempts and interprets the exercises in terms of the security controls involved.",
    evidenceHeading: "Training outcomes",
    evidence: [
      { label: "Access control and authentication", detail: "Enforce resource ownership and authorization on the server and handle account identity consistently." },
      { label: "Logging and configuration", detail: "Correlate authentication outcomes with sensitive actions. Keep secrets out of logs and restrict diagnostic details to protected channels." },
      { label: "Supply chain and cryptography", detail: "Use trusted dependencies, verify provenance, and keep cryptographic secrets out of untrusted clients." },
      { label: "Application design", detail: "Enforce trust boundaries on the server." },
    ],
    limitations: ["The submitted report records completion of both six-task rooms. Platform records were not independently authenticated. The coursework does not establish a certification or a production application assessment."],
    lessons: "Secure application design brings together authorization, trustworthy identity, cryptography, dependency governance, and useful telemetry. Recording unsuccessful attempts helps separate hypotheses from evidence.",
  },
  {
    slug: "incident-response",
    visual: evidenceVisuals["incident-response"],
    title: "Incident Response & Detection Gap Assessment",
    category: "Security operations / Incident response",
    categoryIcon: "activity",
    coursework: "Penetration Testing and Incident Response · Operational Security",
    featured: true,
    summary: "I translated evidence from an authorized network lab into a detection improvement plan and contributed to a separate team capstone on operational security.",
    toolsLabel: "Frameworks used in coursework",
    tools: ["NIST CSF 1.1", "NIST SP 800-61 Rev. 2", "NIST SP 800-53", "NIST RMF"],
    scope: "I mapped observed network and host activity to potential telemetry, including authentication, file access, process activity, firewall logs, and network alerts. The team capstone developed response roles, risk priorities, and security recommendations for a fictional organization.",
    evidenceHeading: "Findings and proposed controls",
    evidence: [
      { label: "Lab observation", detail: "One assigned Windows training host had native auditing gaps for file sharing, Registry activity, and process creation." },
      { label: "Proposed monitoring", detail: "Collect relevant host and network events in a monitored SIEM. Define baselines, assign ownership, and prioritize sensitive data access and privileged activity." },
      { label: "Individual contribution", detail: "My capstone reflection describes contributions to access-control design, malware defense, and cryptographic recommendations aligned with NIST controls." },
    ],
    limitations: ["The observed configuration applies to one training host. Monitoring integrations, alert rules, and response procedures were recommendations without production deployment or testing. The capstone was a team deliverable, and the framework versions reflect the coursework."],
    lessons: "Connect detection signals to business risk, clear triage responsibilities, and repeatable validation. Test coverage after controls are implemented.",
  },
  {
    slug: "network-architecture",
    visual: evidenceVisuals["network-architecture"],
    title: "Secure Network Architecture & Segmentation",
    category: "Network security / Architecture",
    categoryIcon: "network",
    coursework: "Network Security · Fall 2025",
    featured: false,
    summary: "I developed a layered network security design and firewall-policy rationale for a fictional organization, linking segmentation to service exposure, remote administration, and maintenance.",
    toolsLabel: "Design concepts",
    tools: ["Stateful firewall", "Access control lists", "LAN/DMZ segmentation", "IDS/IPS", "VPN"],
    scope: "I defined internal, perimeter, and public-facing zones and described service-specific access policies, layered protections, and practices for maintaining the design.",
    evidenceHeading: "Deliverables",
    evidence: [
      { label: "Segmentation design", detail: "Separate public-facing services from sensitive internal systems and permit only authorized service traffic." },
      { label: "Maintenance plan", detail: "Account for signature updates, firmware review, and configuration backups." },
      { label: "Recommended controls", detail: "Use VPN and MFA for controlled remote administration. Consider centralized security monitoring as follow-up work." },
    ],
    limitations: ["The coursework documents a design for a fictional scenario. It does not establish production deployment, measured availability, policy enforcement, or attack prevention."],
    lessons: "Pair segmentation and least privilege with documented maintenance, recovery, and validation procedures. A dedicated lab could test the proposed policy before any deployment.",
  },
  {
    slug: "system-hardening",
    visual: evidenceVisuals["system-hardening"],
    title: "Windows & Linux Security Hardening Labs",
    category: "Infrastructure security / System administration",
    categoryIcon: "server",
    coursework: "Operating Systems & Mobile Devices",
    featured: false,
    summary: "My operating-system security coursework covered account administration, host protection, access control, and Linux security configuration.",
    toolsLabel: "Lab topics and concepts",
    tools: ["Windows security settings", "Active Directory", "Linux accounts and privileges", "Host firewalls"],
    scope: "The Windows written work covered accounts, protection settings, updates, firewalls, and logs. Separate Active Directory and Linux exercises addressed group permissions, administrative privileges, access policy, and service review.",
    evidenceHeading: "Written work and lab objectives",
    evidence: [
      { label: "Windows", detail: "Written answers explain the risks of security exclusions and the purpose of memory protections, updates, and account-group membership." },
      { label: "Active Directory", detail: "The lab objectives covered role-based group and folder access." },
      { label: "Linux", detail: "The lab objectives covered restricted administrative access, password requirements, service-specific firewall policy, and security log review." },
    ],
    limitations: ["Windows written answers were reviewed. The available evidence describes Active Directory and Linux lab objectives, and successful configuration of those settings was not independently verified. The coursework does not establish production hardening."],
    lessons: "Combine least privilege, patch management, controlled network access, and log visibility. Verify the intended setting and its operational effect before claiming a control works.",
  },
  {
    slug: "database-security",
    visual: evidenceVisuals["database-security"],
    title: "Database Security, Permissions & Audit Design",
    category: "Data security / Access management",
    categoryIcon: "database",
    coursework: "Database Security · 2026",
    featured: false,
    summary: "I wrote SQL access-control scripts and database audit-query examples for a fictional small-business scenario and proposed safeguards for a mobile application.",
    toolsLabel: "Tools and design concepts",
    tools: ["SQL Server", "SQL", "Permissions", "Database auditing"],
    scope: "I designed roles with different data permissions, prepared examples for reviewing identity and audit configuration events, and recommended protections for data in transit and at the application and database boundary.",
    evidenceHeading: "Deliverables",
    evidence: [
      { label: "Access-control scripts", detail: "The submitted scripts assigned broader data access to one fictional role and read access with narrowly scoped insertion rights to another. Structural modification permissions were excluded." },
      { label: "Audit-query examples", detail: "The examples covered successful and failed logins, password changes, new database users, and changes to auditing." },
      { label: "Application recommendations", detail: "Apply least privilege, MFA, parameterized queries, and encrypted communications." },
    ],
    limitations: ["The records document written scripts and recommendations. They do not verify execution of every query or establish a live deployment, actual audit findings, or compliance assurance."],
    lessons: "Treat authentication, authorization, integrity, and confidentiality as distinct controls. Test permissions with representative accounts and validate audit-query behavior before relying on the results.",
  },
  {
    slug: "it-security-auditing",
    visual: evidenceVisuals["it-security-auditing"],
    title: "IT Security Audit Planning & Risk Assessment",
    category: "Governance, risk and compliance",
    categoryIcon: "checklist",
    coursework: "Assessments and Audits",
    featured: false,
    summary: "I prepared a proposed security audit for a fictional healthcare technology provider, focusing on Windows and Unix/Linux environments, vulnerability management, and network integrity.",
    toolsLabel: "Proposed audit tools and methods",
    tools: ["Nessus", "Nmap", "Netstat", "Evidence validation"],
    scope: "I defined audit objectives, proposed procedures, corroboration methods, expected outcomes, and the assumptions an auditor would need to confirm. Healthcare privacy requirements provided context for the fictional scenario.",
    evidenceHeading: "Planned procedures",
    evidence: [
      { label: "Vulnerability review", detail: "Compare reported patch gaps with system update records for a sample of servers." },
      { label: "Network service review", detail: "Compare discovered services with approved network policy." },
      { label: "Unix/Linux connection review", detail: "Compare observed connections and their associated processes with expected application behavior." },
    ],
    limitations: ["This was an academic audit plan. No audit execution, discovered vulnerabilities, compliance determination, or client engagement was established. The tools were proposed for this scenario."],
    lessons: "Keep assumptions and expected results distinct from verified observations. Corroborate tool results against policy or system records before drawing conclusions.",
  },
];
