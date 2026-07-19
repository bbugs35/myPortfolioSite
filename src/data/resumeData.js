import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Code2,
  Layers,
  Database,
  CheckSquare,
  Wrench,
  GitBranch,
} from "lucide-react";

export const NAV_ITEMS = [
  { id: "hero",       n: "01", label: "Summary"    },
  { id: "roadmap",    n: "02", label: "Timeline"   },
  { id: "experience", n: "03", label: "Experience" },
  { id: "skills",     n: "04", label: "Skills"     },
  { id: "education",  n: "05", label: "Education"  },
  { id: "contact",    n: "06", label: "Contact"    },
];

export const STATS = [
  { value: "10+",  label: "Years of frontend engineering"   },
  { value: "400+", label: "Legacy pages migrated to React"  },
  { value: "40+",  label: "Campaign & brand pages shipped"  },
  { value: "4",    label: "Companies contributed to"        },
];

// Segment widths are proportional to tenure in months.
// Nivid 6m · Assert 34m · BORN 50m · TechM 25m → total 115m
export const ROADMAP_SEGMENTS = [
  {
    code:    "EXP-04",
    width:   5.2,
    from:    "Aug 2015",
    to:      "Feb 2016",
    role:    "Software Development Intern",
    org:     "Nivid Technologies",
    status:  "done",
  },
  {
    code:    "EXP-03",
    width:   29.6,
    from:    "Feb 2016",
    to:      "Dec 2018",
    role:    "Software Engineer",
    org:     "Assert Tech",
    status:  "done",
  },
  {
    code:    "EXP-02",
    width:   43.5,
    from:    "Dec 2018",
    to:      "Feb 2023",
    role:    "Software Engineer",
    org:     "BORN Group",
    status:  "done",
  },
  {
    code:    "EXP-01",
    width:   21.7,
    from:    "Mar 2023",
    to:      "Present",
    role:    "Senior Software Engineer",
    org:     "Tech Mahindra Ltd",
    status:  "current",
  },
];

export const YEAR_TICKS = [
  { label: "2015", pct: 0    },
  { label: "2017", pct: 18.3 },
  { label: "2019", pct: 36.5 },
  { label: "2021", pct: 54.8 },
  { label: "2023", pct: 73.0 },
  { label: "2025", pct: 91.3 },
];

export const EXPERIENCES = [
  {
    code:     "EXP-01",
    status:   "current",
    dates:    "Mar 2023 — Present",
    title:    "Senior Software Engineer",
    org:      "Tech Mahindra Ltd",
    location: "Bangalore, India",
    stack:    ["React", "JavaScript", "Redux", "REST API", "Agile", "Git", "Figma"],
    bullets:  [
      "Led the frontend development of Walmart campaign and brand pages, including migrating 400+ legacy pages to React for improved scalability and maintainability.",
      "Built an internal page builder that enabled Product Owners and Campaign Managers to create campaign and shelf pages independently, accelerating content delivery.",
      "Developed 40+ responsive campaign and brand pages for major Walmart marketing initiatives.",
      "Partnered with Product Owners, Designers, and Business teams to translate requirements into scalable, production-ready solutions.",
      "Owned end-to-end feature delivery, from technical planning and development to QA, client reviews, and production releases.",
    ],
  },
  {
    code:     "EXP-02",
    status:   "done",
    dates:    "Dec 2018 — Feb 2023",
    title:    "Software Engineer",
    org:      "BORN Group",
    location: "Bangalore, India",
    stack:    ["React", "JavaScript", "REST API", "Git", "Figma", "Agile"],
    bullets:  [
      "Developed responsive, mobile-first brand and campaign experiences for Walmart and Sam's Club, supporting large-scale marketing initiatives and customer engagement.",
      "Built interactive campaign and event experiences for Strider Bikes and Cigna Healthcare, delivering cross-browser compatible and high-performance frontend solutions.",
      "Developed an internal React-based knowledge portal with Vimeo integration, centralising onboarding, knowledge transfer, and technical training for employees.",
    ],
  },
  {
    code:     "EXP-03",
    status:   "done",
    dates:    "Feb 2016 — Dec 2018",
    title:    "Software Engineer",
    org:      "Assert Tech",
    location: "Bangalore, India",
    stack:    ["JavaScript", "jQuery", "Bootstrap", "REST API", "Git", "Agile"],
    bullets:  [
      "Developed responsive frontend solutions for internal and customer-facing applications for Avaya, improving usability and supporting business operations.",
      "Built and maintained promotional landing pages for Optus, delivering responsive, cross-browser compatible experiences for marketing campaigns.",
      "Troubleshot and resolved frontend issues, improving application stability, performance, and user experience across modern browsers and devices.",
    ],
  },
  {
    code:     "EXP-04",
    status:   "done",
    dates:    "Aug 2015 — Feb 2016",
    title:    "Software Development Intern",
    org:      "Nivid Technologies",
    location: "Bangalore, India",
    stack:    ["HTML", "CSS", "JavaScript", "jQuery"],
    bullets:  [
      "Assisted in the development of an insurance e-commerce application, building frontend features and supporting application maintenance activities.",
      "Collaborated with senior developers to implement responsive UI components, fix bugs, and enhance the overall user experience across the application.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    Icon:   Code2,
    title:  "Frontend",
    skills: ["React", "TypeScript", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", "Responsive Web Dev", "jQuery"],
  },
  {
    Icon:   Layers,
    title:  "State Management",
    skills: ["Redux", "Context API"],
  },
  {
    Icon:   Database,
    title:  "APIs & Data",
    skills: ["REST API", "GraphQL"],
  },
  {
    Icon:   CheckSquare,
    title:  "Testing",
    skills: ["Manual Testing", "Playwright"],
  },
  {
    Icon:   Wrench,
    title:  "Tools",
    skills: ["Git", "Figma", "Jira & Workfront"],
  },
  {
    Icon:   GitBranch,
    title:  "Methodologies",
    skills: ["Agile / Scrum"],
  },
];

export const CONTACT_FIELDS = [
  { label: "Name",         value: "Bharath Kunamneni"         },
  { label: "Role",         value: "Senior Frontend Developer"  },
  { label: "Experience",   value: "10+ years"                  },
  { label: "Status",       value: "Open to opportunities"      },
  { label: "Location",     value: "Bangalore, India"           },
  { label: "Availability", value: "Ready to discuss"           },
];

export const CONTACT_ACTIONS = [
  { href: "mailto:bbugs35@gmail.com",                  Icon: Mail,     label: "bbugs35@gmail.com" },
  { href: "tel:+919066818774",                         Icon: Phone,    label: "+91 90668 18774"    },
  { href: "https://linkedin.com/in/bharathkunamneni",  Icon: Linkedin, label: "LinkedIn Profile"   },
  { href: "https://bharathkunamneni.com",               Icon: Globe,    label: "bharathkunamneni.com" },
];

export const HERO_CONTACTS = [
  { href: "mailto:bbugs35@gmail.com",                 Icon: Mail,     label: "bbugs35@gmail.com" },
  { href: "tel:+919066818774",                        Icon: Phone,    label: "+91 90668 18774"    },
  { href: "https://linkedin.com/in/bharathkunamneni", Icon: Linkedin, label: "linkedin.com/in/bharathkunamneni" },
  { href: "https://bharathkunamneni.com",              Icon: Globe,    label: "bharathkunamneni.com" },
  { href: null,                                       Icon: MapPin,   label: "Bangalore, India" },
];

export const PROFILE = {
  name:    "Bharath Kunamneni",
  role:    "Senior Frontend Developer",
  summary:
    "Senior Frontend Engineer with 10+ years of experience building " +
    "scalable web applications and leading frontend initiatives for global products. " +
    "Experienced in collaborating with cross-functional teams to deliver maintainable, " +
    "high-quality solutions that improve both user and business outcomes.",
};
