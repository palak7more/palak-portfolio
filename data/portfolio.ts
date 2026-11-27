// 🧾 Every project the Skills panel can point to
export type ProjectId = "sms" | "pred" | "hub" | "bunny" | "folio" | "enc" | "pbi";

export type ProjectRef = {
  title: string;
  blurb: string;
  link: string;
};

export const projectRefs: Record<ProjectId, ProjectRef> = {
  sms: {
    title: "Student Management System",
    blurb: "Java Swing desktop app with MySQL storage via JDBC",
    link: "https://github.com/palak7more/Student-Management-System",
  },
  pred: {
    title: "Student Performance Predictor",
    blurb: "ML model predicting marks from study hours",
    link: "https://github.com/palak7more/Student-Performance-Predictor",
  },
  hub: {
    title: "Intern Hub",
    blurb: "UI/UX case study for a college internship portal",
    link: "https://www.linkedin.com/in/palak-more-419072353",
  },
  bunny: {
    title: "Bunny Planner",
    blurb: "Electron productivity app with focus timers",
    link: "https://github.com/palak7more",
  },
  folio: {
    title: "This portfolio",
    blurb: "Next.js, TypeScript, Tailwind and hand-built animations",
    link: "https://github.com/palak7more",
  },
  enc: {
    title: "Encompass Ideas internship",
    blurb: "Client websites and Shopify storefronts",
    link: "#experience",
  },
  pbi: {
    title: "Power BI project",
    blurb: "Data dashboard built in Power BI",
    link: "https://github.com/palak7more",
  },
};

// 🧩 Skills, grouped
export type Skill = {
  name: string;
  uses: ProjectId[];
  note?: string;
};

export type SkillGroup = {
  name: string;
  color: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Backend & data",
    color: "#7b5cff",
    skills: [
      { name: "Java", uses: ["sms"] },
      { name: "Python", uses: ["pred"] },
      { name: "SQL", uses: ["sms"] },
      { name: "MySQL", uses: ["sms"] },
      { name: "JDBC", uses: ["sms"] },
      {
        name: "OOP",
        uses: ["sms"],
        note: "My Student Management System is split into classes like AddStudent, UpdateStudent and DatabaseConnection, each with one job.",
      },
      {
        name: "Data Structures",
        uses: [],
        note: "Practised through college coursework in Java: arrays, lists, stacks, queues, trees and searching/sorting.",
      },
    ],
  },
  {
    name: "Web & apps",
    color: "#ff6f9c",
    skills: [
      { name: "Next.js", uses: ["folio"] },
      { name: "TypeScript", uses: ["folio"] },
      { name: "HTML & CSS", uses: ["bunny", "folio"] },
      { name: "JavaScript", uses: ["bunny", "folio"] },
      { name: "Electron", uses: ["bunny"] },
      { name: "WordPress", uses: ["enc"] },
      { name: "Shopify", uses: ["enc"] },
    ],
  },
  {
    name: "Tools & design",
    color: "#2aa3e0",
    skills: [
      { name: "Git & GitHub", uses: ["sms", "pred", "folio"], note: "Every project I build lives on GitHub." },
      { name: "Figma", uses: ["hub"] },
      { name: "UI/UX", uses: ["hub", "enc"] },
      { name: "Power BI", uses: ["pbi"] },
      { name: "Jupyter", uses: ["pred"] },
    ],
  },
];

// 💼 Experience (Lesson 6)
export type Job = {
  role: string;
  company: string;
  start: string;
  end: string;
  place: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    role: "Digital Marketing Intern",
    company: "Encompass Ideas",
    start: "Feb 2026",
    end: "Jul 2026",
    place: "Mumbai · on-site",
    points: [
      "Built and launched business websites and e-commerce storefronts using WordPress, Elementor, WooCommerce and Shopify",
      "Turned approved UI/UX mockups into live, mobile-responsive Shopify storefronts",
      "Designed user flows, page structures and feature plans for client websites and an internal software tool",
      "Improved site navigation, layouts and responsiveness across projects",
      "Managed product catalogues and applied on-page SEO to improve search visibility",
    ],
    tags: ["WordPress", "Shopify", "WooCommerce", "UI/UX", "SEO"],
  },
];

// 🗂️ Projects (Lesson 7)
export type Project = {
  title: string;
  color: string;
  description: string;
  tags: string[];
  link: string;
  linkText: string;
  image?: string; // optional screenshot in /public, e.g. "/projects/sms.png"
};

export const projects: Project[] = [
  {
    title: "Student Management System",
    color: "#9fdcff",
    description:
      "A Java desktop app with a Swing GUI to add, view, update and delete student records, backed by MySQL through JDBC.",
    tags: ["Java", "Swing", "MySQL", "JDBC", "OOP"],
    link: "https://github.com/palak7more/Student-Management-System",
    linkText: "View code ↗",
  },
  {
    title: "Intern Hub",
    color: "#ffb3c8",
    description:
      "A UI/UX case study for a single-college internship portal that replaces messy WhatsApp groups with one place for openings, applications and status.",
    tags: ["UX research", "User flows", "Wireframes", "Figma"],
    link: "https://www.linkedin.com/in/palak-more-419072353",
    linkText: "Read case study ↗",
  },
  {
    title: "Student Performance Predictor",
    color: "#ffe08a",
    description:
      "A simple machine-learning model that predicts student marks from study hours, explored in a Jupyter notebook.",
    tags: ["Python", "ML", "Jupyter"],
    link: "https://github.com/palak7more/Student-Performance-Predictor",
    linkText: "View code ↗",
  },
  {
    title: "Bunny Planner",
    color: "#cbb8ff",
    description:
      "A cute desktop productivity app with task management, a focus timer per task, completion history and an always-on-top widget.",
    tags: ["Electron", "JavaScript", "HTML", "CSS"],
    link: "https://github.com/palak7more",
    linkText: "Code coming soon",
  },
];

// 📬 Contact (Lesson 8)
// Add your email between the quotes, e.g. "palak@example.com". Empty = the email line is hidden.
export const contact = {
  email: "palak7more@gmail.com",
  location: "Mumbai · on-site / hybrid / remote",
  linkedin: "https://www.linkedin.com/in/palak-more-419072353",
  github: "https://github.com/palak7more",
};
