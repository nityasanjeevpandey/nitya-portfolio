// Centralized portfolio content for Nitya Pandey.
// Updated from resume (NityaResume.pdf). Edit anything here.

// Public-folder assets need the Vite base path so they work both locally and
// on GitHub Pages under /nitya-portfolio/.
const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const site = {
  name: "Nitya Pandey",
  firstName: "Nitya",
  lastName: "Pandey",
  greeting: "Hello, I'm",
  tagline: "B.Sc. IT Student | Aspiring Full Stack Developer",
  intro:
    "I build practical, user-friendly digital experiences — from full-stack web apps to creative interfaces — with curiosity, care, and a love for learning.",
  email: "nityasanjeevpandey@gmail.com",
  phone: "+91 6388069862",
  phoneHref: "tel:+916388069862",
  location: "Panvel, Navi Mumbai, Maharashtra, India",
  resumeUrl: asset("resume.pdf"),
  socials: {
    github: "https://github.com/nityasanjeevpandey", // TODO: confirm your GitHub URL
    linkedin: "https://www.linkedin.com/in/nityasanjeevpandey", // TODO: confirm your LinkedIn URL
    email: "mailto:nityasanjeevpandey@gmail.com",
  },
  avatar: asset("profile.jpg"),
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  heading: "A Little About Me",
  lead: "I'm a B.Sc. Information Technology student at Pillai College of Arts, Commerce & Science, passionate about building useful digital experiences. I enjoy turning ideas into functional applications, exploring new technologies, and growing as a full-stack developer through hands-on projects and continuous learning.",
  cards: [
    { label: "Degree", value: "B.Sc. Information Technology", icon: "GraduationCap" },
    { label: "College", value: "Pillai College of Arts, Commerce & Science", icon: "Building2" },
    { label: "Current Focus", value: "Full Stack Development", icon: "Compass" },
    { label: "Interests", value: "Web Apps, UI/UX & Creative Design", icon: "Sparkles" },
  ],
  stats: [
    { value: "5+", label: "Projects Built" },
    { value: "10+", label: "Technologies" },
    { value: "∞", label: "Curiosity" },
  ],
};

export const skillCategories = [
  {
    title: "Frontend",
    icon: "Layout",
    tone: "lavender",
    skills: [
      { name: "HTML", icon: "Code2" },
      { name: "CSS", icon: "Palette" },
      { name: "JavaScript", icon: "Braces" },
      { name: "React.js", icon: "Atom" },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    tone: "pink",
    skills: [
      { name: "Java", icon: "Coffee" },
      { name: "C#", icon: "Code" },
      { name: "Python", icon: "Terminal" },
      { name: "Node.js & Express", icon: "Hexagon" },
      { name: "ASP.NET Web Forms", icon: "Boxes" },
    ],
  },
  {
    title: "Database",
    icon: "Database",
    tone: "blue",
    skills: [
      { name: "SQL", icon: "Database" },
      { name: "MongoDB", icon: "Cylinder" },
      { name: "Apache Derby", icon: "HardDrive" },
    ],
  },
  {
    title: "Tools & Practices",
    icon: "Wrench",
    tone: "peach",
    skills: [
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "Github" },
      { name: "VS Code", icon: "Code" },
      { name: "REST APIs", icon: "Workflow" },
      { name: "Figma", icon: "PenTool" },
    ],
  },
];

export const projects = [
  {
    name: "Craftelle",
    tagline: "Where handmade finds a home.",
    description:
      "A full-stack handmade marketplace built with the MERN stack. It supports role-based authentication for artists and buyers, product management with image uploads, category browsing, and cart/wishlist features — wrapped in a modern, responsive UI.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    image: asset("projects/craftelle.svg"),
    accent: "#F2B8D4",
    accentSoft: "#FCEEF5",
    github: "",
    live: "",
  },
  {
    name: "ShopEase",
    tagline: "Shop simple. Shop smart.",
    description:
      "A full-stack e-commerce web application with product listing, a contact form, and secure login. Built with a modular React frontend and RESTful Node/Express backend, using bcrypt for password security and MongoDB for data storage.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    image: asset("projects/shopease.svg"),
    accent: "#B9A5F5",
    accentSoft: "#EFEAFF",
    github: "",
    live: "",
  },
  {
    name: "PatThePet",
    tagline: "Care made organized.",
    description:
      "A full-stack Java desktop application for vet clinic and pet record management. Features secure login with role-based access, CRUD operations for pets, vets, appointments, payments, and messages, backed by an Apache Derby relational database.",
    tags: ["Java Swing", "JDBC", "Apache Derby", "SQL"],
    image: asset("projects/patthepet.svg"),
    accent: "#A8D4F5",
    accentSoft: "#EDF6FD",
    github: "",
    live: "",
  },
  {
    name: "PawCare",
    tagline: "Appointments, simplified.",
    description:
      "A full-stack ASP.NET Web Forms platform for veterinary appointments and records. Implements CRUD operations using GridView and SQL Server, with Master Pages, Calendar control, and server-side validation for a smooth workflow.",
    tags: ["ASP.NET", "C#", "SQL Server", "Web Forms"],
    image: asset("projects/pawcare.svg"),
    accent: "#B8DEC9",
    accentSoft: "#EEF8F2",
    github: "",
    live: "",
  },
  {
    name: "A.I. Assistant",
    tagline: "Your voice, your command.",
    description:
      "A voice-controlled AI assistant built with Python. It handles voice commands, Wikipedia search, email sending, and everyday automation using libraries like pyttsx3, SpeechRecognition, and smtplib.",
    tags: ["Python", "SpeechRecognition", "Automation"],
    image: asset("projects/ai-assistant.svg"),
    accent: "#F5D0B5",
    accentSoft: "#FFF5EE",
    github: "",
    live: "",
  },
];

export const education = [
  {
    degree: "B.Sc. Information Technology",
    institution: "Pillai College of Arts, Commerce & Science",
    location: "New Panvel, Navi Mumbai",
    period: "Second Year · Currently Pursuing",
    note: "Building a strong foundation in programming, web technologies, and databases while applying concepts through real coursework and self-driven projects.",
    highlights: [
      "Hands-on full-stack & programming projects",
      "Learning Java, ASP.NET, React, Node.js & databases",
      "Active interest in UI/UX and creative problem solving",
    ],
  },
];

export const certifications = [
  {
    title: "DevOps Fundamentals",
    issuer: "College Certification",
    date: "—",
    icon: "Workflow",
    color: "#B9A5F5",
  },
  {
    title: "Graphic Designing Certification",
    issuer: "College Certification",
    date: "—",
    icon: "PenTool",
    color: "#F2B8D4",
  },
  {
    title: "Content Writing",
    issuer: "College Certification",
    date: "—",
    icon: "FileText",
    color: "#A8D4F5",
  },
];

export const beyondCoding = [
  { name: "Graphic Designing", icon: "Palette", color: "#EFEAFF" },
  { name: "Editing", icon: "Film", color: "#FCEEF5" },
  { name: "Sketching", icon: "Pencil", color: "#EDF6FD" },
  { name: "Cricket", icon: "Trophy", color: "#EEF8F2" },
  { name: "Dancing", icon: "Music2", color: "#FFF5EE" },
  { name: "Creative Writing", icon: "BookOpen", color: "#F6F1FF" },
  { name: "Learning New Languages", icon: "Languages", color: "#FDF0F6" },
];
