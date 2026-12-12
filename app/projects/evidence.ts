type EvidenceEquivalent =
  | { readonly kind: "details"; readonly items: readonly { readonly label: string; readonly detail: string }[] }
  | {
      readonly kind: "table";
      readonly title: string;
      readonly columns: readonly string[];
      readonly rows: readonly (readonly [string, ...string[]])[];
      readonly note: string;
    };

type Illustration = {
  readonly filename: string;
  readonly width: number;
  readonly height: number;
  readonly label: string;
  readonly caption: string;
  readonly alt: string;
};

export type EvidenceVisual = {
  readonly heading: string;
  readonly equivalent: EvidenceEquivalent;
} & (Illustration | { readonly filename?: never });

export const evidenceVisuals = {
  "network-penetration-testing": {
    heading: "Selected scan observation",
    equivalent: {
      kind: "details",
      items: [
        { label: "Scanner result", detail: "GVM reported Windows 7 SP1 end-of-life detection in the authorized lab, with an end-of-life date of January 14, 2020. Detection alone does not establish exploitation." },
        { label: "Scanner rating", detail: "10.0 Critical with 80% quality of detection. This single scanner rating is distinct from the academic report’s qualitative grouped ratings." },
      ],
    },
  },
  "windows-digital-forensics": {
    heading: "Evidence integrity check",
    equivalent: {
      kind: "table",
      title: "Integrity checks by investigation",
      columns: ["Investigation", "Recorded check"],
      rows: [
        ["File examination", "FTK Imager reported a post-examination match for MD5 and SHA-1. The coursework report records matching values at the separate pre-examination check."],
        ["Registry examination", "Hash and independent clock checks were not recorded."],
        ["Packet capture examination", "Matching pre- and post-examination capture hashes reported."],
      ],
      note: "Matching hashes support evidence consistency. Authenticity and attribution require independent corroboration.",
    },
  },
  "web-application-security": {
    filename: "owasp-control-map.svg",
    width: 760,
    height: 440,
    heading: "OWASP defensive control map",
    label: "Explanatory diagram",
    caption: "Defensive principles from two guided OWASP Top 10 rooms. The coursework report records room completion. The diagram summarizes concepts and makes no claim of certification.",
    alt: "Seven OWASP training topics are paired with defensive principles, from server-side resource authorization to server-side trust boundaries. The pairs are listed below.",
    equivalent: {
      kind: "details",
      items: [
        { label: "Access control", detail: "Authorize access to resources on the server." },
        { label: "Authentication", detail: "Handle account identity consistently." },
        { label: "Logging and alerting", detail: "Correlate sensitive actions with related events." },
        { label: "Misconfiguration", detail: "Limit diagnostic disclosures." },
        { label: "Software supply chain", detail: "Use trusted dependencies and verify provenance." },
        { label: "Cryptography", detail: "Keep secrets away from untrusted clients." },
        { label: "Insecure design", detail: "Enforce trust boundaries on the server." },
      ],
    },
  },
  "incident-response": {
    filename: "detection-workflow.svg",
    width: 760,
    height: 414,
    heading: "Detection and response workflow",
    label: "Proposed workflow",
    caption: "The academic monitoring assessment proposed collecting host and network events, correlating them in a SIEM, and triaging and escalating the results. Production deployment and validation were outside the coursework.",
    alt: "Host and file-server events and network telemetry feed proposed SIEM correlation, then analyst triage, corroboration, and escalation.",
    equivalent: {
      kind: "details",
      items: [
        { label: "Collect", detail: "Gather relevant host and file-server events alongside firewall and IDS records." },
        { label: "Correlate", detail: "Use proposed SIEM baselines and alert priorities to put events in context." },
        { label: "Review", detail: "Have analysts triage, corroborate, and escalate findings. Assign response ownership and test coverage as follow-up work." },
      ],
    },
  },
  "network-architecture": {
    filename: "network-segmentation.svg",
    width: 760,
    height: 430,
    heading: "Layered network segmentation",
    label: "Conceptual design",
    caption: "This simplified coursework design uses a stateful firewall to separate the internal LAN and public-facing DMZ. IDS/IPS and controlled remote administration are design considerations. The diagram documents a proposal.",
    alt: "The Internet connects to a stateful firewall. Branches lead to the internal LAN for directory, application, file, and user systems and to the public-facing DMZ for web and mail services.",
    equivalent: {
      kind: "details",
      items: [
        { label: "Internet and firewall", detail: "A stateful firewall mediates access and separates the zones." },
        { label: "Internal LAN", detail: "Contains directory services, applications, files, and user devices." },
        { label: "Public-facing DMZ", detail: "Houses web and mail services separately from internal resources." },
        { label: "Additional considerations", detail: "The coursework also considers IDS/IPS and controlled remote administration." },
      ],
    },
  },
  "system-hardening": {
    filename: "hardening-topics.svg",
    width: 760,
    height: 347,
    heading: "Windows and Linux hardening topics",
    label: "Explanatory lab-topic map",
    caption: "A map of the Windows and Linux coursework objectives. Successful configuration of the settings was not independently verified.",
    alt: "Four coursework topic groups: account and privilege management, host protection, Linux administration, and network exposure.",
    equivalent: {
      kind: "details",
      items: [
        { label: "Account and privilege management", detail: "Local users, directory roles, group membership, and policy." },
        { label: "Host protection", detail: "Updates, Defender settings, security exclusions, and logs." },
        { label: "Linux administration", detail: "Administrator privileges, password policy, and root access restrictions." },
        { label: "Network exposure", detail: "Host firewall zones and service-specific traffic policy." },
      ],
    },
  },
  "database-security": {
    filename: "database-permissions.svg",
    width: 760,
    height: 392,
    heading: "Database permission design",
    label: "Submitted-script design",
    caption: "The submitted SQL examples define one broad data role and another with read access and narrowly scoped insert access. The diagram shows intended grants from the scripts. Execution and effective permissions were not independently verified.",
    alt: "Both proposed roles have read access. The broad role has insert, update, and delete grants. The restricted role has a narrow insert grant. Neither script grants schema changes.",
    equivalent: {
      kind: "table",
      title: "Intended grants in the submitted scripts",
      columns: ["Permission", "Broad role", "Restricted role"],
      rows: [
        ["Read data", "Granted", "Granted"],
        ["Insert data", "Granted", "Narrow scope"],
        ["Update or delete", "Granted", "No grant shown"],
        ["Change schema", "No grant shown", "No grant shown"],
      ],
      note: "An absent grant in the submitted examples does not establish a deny or rule out inherited permissions.",
    },
  },
  "it-security-auditing": {
    filename: "audit-corroboration.svg",
    width: 760,
    height: 326,
    heading: "Audit evidence corroboration",
    label: "Proposed audit procedure",
    caption: "The academic audit plan pairs planned observations with records and policies that could corroborate them. The assignment did not establish actual audit execution or a compliance determination.",
    alt: "The proposed audit compares Windows vulnerability observations with patch records, Windows service observations with network policy, and Unix or Linux connections with expected process activity.",
    equivalent: {
      kind: "details",
      items: [
        { label: "Windows vulnerability review", detail: "Compare reported patch gaps with system update records." },
        { label: "Windows service review", detail: "Compare observed services with approved network policy." },
        { label: "Unix/Linux connection review", detail: "Compare connections and associated processes with expected activity." },
      ],
    },
  },
} as const satisfies Record<string, EvidenceVisual>;
