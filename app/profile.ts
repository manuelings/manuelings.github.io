export const links = {
  linkedin: "https://www.linkedin.com/in/manuelgraterol/",
  github: "https://github.com/manuelings",
  musicPlayer: "https://github.com/manuelings/expo-music-player",
} as const;

export const roles = [
  { title: "VSAT Installer Support Specialist", dates: "May 2022 – May 2023", details: [
    "Helped field installers diagnose connectivity faults across satellite modems, routers, switches and wireless devices.",
    "Used VMware tools to access modems remotely, configure equipment and restore service."
  ] },
  { title: "Technical Support Specialist", dates: "Aug 2020 – May 2022", details: [
    "Managed user accounts and access permissions in Active Directory and supported SAP application users.",
    "Tracked service issues in Salesforce, documented resolutions and escalated complex cases."
  ] },
] as const;

export const education = [
  { date: "Fall 2026", degree: "B.S. in Cybersecurity", school: "Bellevue University", note: "Coursework completed · Degree conferral pending" },
  { date: "Jan 2023", degree: "Computer Systems and Information Technology", school: "Sheridan Technical College", note: "900-hour certificate" },
  { date: "May 2019", degree: "Telecommunications Engineering", school: "Universidad Rafael Urdaneta", note: "Bachelor’s degree" },
] as const;

export const skills = [
  { title: "Network Operations", context: "HughesNet · Professional", tools: ["VSAT", "VMware", "Routers & switches"], detail: "Traced connectivity problems between field equipment and the satellite link, then worked with installers to bring modems back online." },
  { title: "Enterprise IT Support", context: "HughesNet · Professional", tools: ["Active Directory", "Salesforce", "SAP"], detail: "Maintained user permissions, supported enterprise applications and documented incident handoffs." },
  { title: "Vulnerability Assessment & Incident Response", context: "Bellevue University · Academic", tools: ["Nmap", "OpenVAS", "NIST CSF"], detail: "Mapped lab hosts, reviewed vulnerability findings and documented risks, detection gaps and remediation options." },
  { title: "Digital Forensics & Scripting", context: "Bellevue University · Academic", tools: ["FTK Imager", "Registry Viewer", "Python", "Bash", "SQL"], detail: "Examined Windows Registry artifacts and verified evidence integrity using hashes. Additional coursework covered scripting and SQL fundamentals." },
] as const;
