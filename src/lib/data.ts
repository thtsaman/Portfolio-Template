import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export const personalInfo = {
  name: "Your Name",
  title: "Your Role / Headline",
  phone: "+00-0000000000",
  subtitle:
    "Write a short one-line summary about what you do and the kind of work you want to highlight.",
  description:
    "Add a few sentences describing your background, key strengths, and the type of projects you build.",
  status: "Optional status message",
  about: "Optional longer bio or an about section placeholder.",
};

export const socialLinks = [
  { name: "GitHub", href: "https://github.com/your-username", icon: "Github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/your-profile/", icon: "Linkedin" },
  { name: "Twitter / X", href: "https://x.com/your-handle", icon: "Twitter" },
  { name: "Email", href: "mailto:your.email@example.com", icon: "Mail" },
  { name: "Portfolio", href: "https://your-site.example", icon: "Devfolio" },
];

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Works", href: "/works" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

export const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "REST APIs", "WebSockets"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Docker", "GitHub Actions"],
  },
  {
    title: "Data & Distributed Systems",
    skills: ["PostgreSQL", "Redis", "Kafka"],
  },
];

export const projects = [
  {
    title: "Project Name",
    subtitle: "Short project subtitle or category",
    tag: "Project Tag",
    tagColor: "text-[#5b3d1f] bg-[#f3e2cf] border-[#d8b58c]",
    image: "/project-image.png",
    description:
      "Write a concise description of what this project does and why it matters.",
    features: [
      "Feature one explained in a short phrase",
      "Feature two explained in a short phrase",
      "Feature three explained in a short phrase",
    ],
    tech: ["Tech 1", "Tech 2", "Tech 3"],
    badge: "Project Badge",
    github: "https://github.com/your-username/your-repo",
    live: "https://your-project.example",
  },
  {
    title: "Another Project",
    subtitle: "A different project description",
    tag: "Category",
    tagColor: "text-[#7a4d24] bg-[#edd9bf] border-[#d5b18b]",
    image: "/another-project.png",
    description:
      "Use this space for a second project summary with a different focus.",
    features: [
      "Helpful capability or outcome",
      "A technical highlight or integration",
      "A result, metric, or user benefit",
    ],
    tech: ["Tech A", "Tech B", "Tech C"],
    badge: "Featured Project",
    github: "https://github.com/your-username/another-repo",
  },
  {
    title: "Third Project",
    subtitle: "A third example project",
    tag: "Example Tag",
    tagColor: "text-[#8a3e34] bg-[#f0d5cc] border-[#d8a99b]",
    image: "/third-project.png",
    description:
      "Add another example project here if you want to show a fuller portfolio.",
    features: [
      "Example feature",
      "Example workflow",
      "Example technical detail",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL"],
    badge: "Sample Project",
    github: "https://github.com/your-username/third-repo",
    live: "https://third-project.example",
  }
  
];

export const experiences = [
  {
    title: "Internship / Job Title",
    organization: "Company or Organization Name",
    period: "Month Year – Month Year",
    logo: "/company-logo.png",
    logoClass: "scale-[2.5]",
    // points: [
    //   "Describe a responsibility, impact, or accomplishment here.",
    // ],
  },
  {
    title: "Open Source Contributor / Role",
    organization: "Program or Organization Name",
    period: "Month Year – Month Year",
    logo: "/program-logo.png",
    logoClass: "scale-100",
    
  },
];

export const awards = [
  {
    title: "Award / Recognition Title",
    description: "Briefly describe the achievement or recognition.",
    image: "/award-image.png",
    certificate: null
  },
  {
    title: "Second Award / Recognition",
    description: "Add another accomplishment or recognition here.",
    image: "/award-image-2.png",
    certificate: null,
  },
  {
    title: "Third Award / Recognition",
    description: "Optional supporting detail for the achievement.",
    image: "/award-image-3.png",
    certificate: null,
  },
  {
    title: "Competition Result / Placement",
    description: "Use this for rankings, placements, or contest results.",
    image: "/award-image-4.png",
    certificate: null,
  },
  {
    title: "Ambassador / Volunteer Role",
    description: "Add a community, leadership, or ambassador role here.",
    image: "/award-image-5.png",
    certificate: "/certificate-placeholder.png",
  },
];

export const education = [
  {
    degree: "Degree / Program Name",
    institution: "School / University Name",
    location: "City, Country",
    period: "Year – Year",
    cgpa: "X.XX / 10",
  },
];
