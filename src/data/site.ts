// All the text on the site lives here. Edit this file to change the content.
// Icon names: https://lucide.dev/icons
import {
  Award,
  Briefcase,
  ChartColumn,
  Code,
  Database,
  GraduationCap,
  Languages,
  Server,
  Smartphone,
  TrafficCone,
} from "lucide-react";

export const profile = {
  name: "Ezzeldin Mohamed",
  title: "Full-Stack Developer",
  intro:
    "I'm Ezzeldin Mohamed, a full-stack developer and Computer Science student from Egypt. I work with Next.js, TypeScript and Node.js, and I recently designed, built and launched a bilingual digital archive for a real client.",
  description:
    "Full-Stack Developer working with Next.js, TypeScript and Node.js. See my projects, experience and CV.",
  email: "ezzeldinmohamedsayed@gmail.com",
  github: "https://github.com/ezzeldinmohamedd",
  linkedin: "https://linkedin.com/in/ezz-eldin-mohamed",
  cv: "/Ezzeldin_Mohamed_FullStack_CV.pdf",
};

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Certificates", href: "/certificates" },
  { label: "Contact", href: "/#contact" },
];

// Shown on the /certificates page. Put the files in public/certificates.
export const certificates = [
  {
    id: "banque-misr",
    title: "Mobile Development Internship",
    issuer: "Banque Misr, Ruwwad Summer Training Program",
    date: "July – August 2026",
    text: "Certificate of completion for the summer training program in the Digital Transformation Sector.",
    tags: ["Kotlin", "Jetpack Compose", "Android Studio"],
    image: "/certificates/banque-misr-mobile-development.jpg",
    width: 1800,
    height: 1269,
    file: "/certificates/banque-misr-mobile-development.pdf",
  },
  {
    id: "route",
    title: "Frontend Development Diploma",
    issuer: "Route IT Training Center",
    date: "September 2025",
    text: "Certificate of completion for the frontend development diploma.",
    tags: [],
    image: "/certificates/route-frontend-diploma.jpg",
    width: 1800,
    height: 1280,
    file: "/certificates/route-frontend-diploma.pdf",
  },
];

const internshipCertificate = "/certificates#banque-misr";

export const about = {
  // Parts with highlight: true are shown in the accent colour.
  statement: [
    { text: "I started with " },
    { text: "frontend", highlight: true },
    { text: ", then moved into the " },
    { text: "backend", highlight: true },
    { text: ". Now I work on the " },
    { text: "whole project", highlight: true },
    { text: ": the database, the API, the interface and the hosting." },
  ],
  text: "My biggest project so far is the AL Mounira Digital Archive. I was the only developer, and I took it from the first idea to a live website in Arabic and English. At university I have also worked on databases, data warehousing and search algorithms.",
  facts: [
    { icon: GraduationCap, label: "Education", value: "BSc Computer Science", detail: "Egypt University of Informatics, class of 2027" },
    {
      icon: Award,
      label: "Internship certificate",
      value: "Mobile Development",
      detail: "Banque Misr, Ruwwad program, 2026",
      certificate: internshipCertificate,
    },
    {
      icon: Award,
      label: "Course certificate",
      value: "Frontend Development",
      detail: "Diploma, Route IT Training Center, 2025",
      certificate: "/certificates#route",
    },
    { icon: Languages, label: "Languages", value: "Arabic and English", detail: "Arabic native, English fluent" },
  ],
};

export const featured = {
  title: "AL Mounira Digital Archive",
  meta: "Client project · Jun – Nov 2026",
  summary:
    "A bilingual (Arabic/English) archive with public search, a role-based staff dashboard, barcode label printing and scanning, and secure file storage.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
  image: "/projects/home-en.png",
  live: "https://almounira.com",
  caseStudy: "/projects/al-mounira",
};

export const experience = [
  {
    icon: Code,
    date: "Jun – Nov 2026",
    role: "Freelance Full-Stack Developer",
    place: "AL Mounira Digital Archive",
    points: [
      "Built and launched a bilingual archive on my own, from the database to the custom domain",
      "Created a staff dashboard with roles, barcode label printing and scanner-based shelving",
      "Secured the REST API and set up hosting, backups and search engine listing",
    ],
    tags: ["Next.js", "Node.js", "MongoDB", "Railway", "Cloudflare"],
    link: { label: "Read the case study", href: featured.caseStudy },
  },
  {
    icon: Smartphone,
    date: "Jul – Aug 2026",
    role: "Mobile Development Intern",
    place: "Banque Misr",
    points: [
      "Completed the Ruwwad Summer Training Program in the Digital Transformation Sector",
      "Built several small Android apps with a modern declarative UI",
      "Reviewed progress and Android practices in meetings with a mentor",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Android Studio"],
    certificate: internshipCertificate,
  },
];

export const projects = [
  {
    icon: Briefcase,
    title: "CareerLaunchpad",
    label: "Team project",
    text: "Career guidance and job matching platform with a normalized MySQL database and skill-based matching queries.",
    tags: ["Python", "MySQL"],
  },
  {
    icon: ChartColumn,
    title: "Olist Data Warehouse & Dashboard",
    label: "Team project",
    text: "Star-schema warehouse built from a 100K+ record e-commerce dataset, with ETL pipelines and a Power BI dashboard.",
    tags: ["SQL Server", "SSIS", "SSAS", "Power BI"],
  },
  {
    icon: TrafficCone,
    title: "AI Traffic Light System",
    text: "Traffic signal controller that uses A* and UCS search to adjust signal phases, with a side-by-side comparison tool.",
    tags: ["Python", "Tkinter"],
  },
];

export const skills = [
  {
    icon: Code,
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap"],
  },
  { icon: Server, group: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT"] },
  { icon: Database, group: "Databases", items: ["MongoDB", "MySQL", "SQL Server"] },
  {
    icon: Smartphone,
    group: "Mobile & Tools",
    items: ["Kotlin", "Jetpack Compose", "Git", "Railway", "Cloudflare"],
  },
];

export const caseStudy = {
  need: "AL Mounira needed a public website where researchers, students and visitors can search books, photographs, maps and documents, plus a private dashboard where staff catalogue and manage the physical collection.",
  role: "I was the only developer. I designed, built and deployed the whole system: database, REST API, frontend, cloud infrastructure and custom domain.",
  features: [
    {
      title: "Public website",
      items: [
        "Search and filter by type, category and keyword",
        "Resource pages, author pages and a personal library for visitors",
        "Full Arabic (right-to-left) and English support",
      ],
    },
    {
      title: "Staff dashboard",
      items: [
        "Staff accounts with roles and permissions",
        "Barcode generation, label printing and scanner-based shelf assignment",
        "PDF and image uploads; drafts stay private until published",
      ],
    },
    {
      title: "Security and operations",
      items: [
        "JWT authentication and password reset by email",
        "Rate limiting, security headers and input sanitization",
        "Database backup and restore scripts",
      ],
    },
  ],
  stack: [
    { layer: "Frontend", tools: "Next.js, React, TypeScript, Tailwind CSS, next-intl, React Query, Zod" },
    { layer: "Backend", tools: "Node.js, Express, MongoDB (Mongoose), JWT" },
    { layer: "Infrastructure", tools: "Railway, MongoDB Atlas, Cloudflare (DNS and R2 storage), Resend, DeepL API" },
  ],
};
