export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "code" | "brain" | "globe" | "container" | "wrench" | "palette";
  accent: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "PROGRAMMING",
    subtitle: "Core Languages & Foundations",
    iconName: "code",
    accent: "from-violet-500/20 to-indigo-500/10",
    skills: ["Python", "C (Basics)", "Java (Basic)"],
  },
  {
    id: "ai-ds",
    title: "AI AND DATA SCIENCE",
    subtitle: "Intelligent Systems & Analytics",
    iconName: "brain",
    accent: "from-blue-500/20 to-purple-500/10",
    skills: ["Artificial Intelligence", "Machine Learning", "Data Analysis", "Excel"],
  },
  {
    id: "web-dev",
    title: "WEB DEVELOPMENT",
    subtitle: "Modern Interactive Interfaces",
    iconName: "globe",
    accent: "from-cyan-500/20 to-blue-500/10",
    skills: ["HTML", "CSS", "React", "Frontend Development"],
  },
  {
    id: "devops",
    title: "DEVOPS AND CLOUD",
    subtitle: "Containers & Deployment",
    iconName: "container",
    accent: "from-purple-500/20 to-sky-500/10",
    skills: ["Docker", "Kubernetes", "Containerization", "Application Deployment"],
  },
  {
    id: "tools",
    title: "TOOLS",
    subtitle: "Daily Engineering Workflow",
    iconName: "wrench",
    accent: "from-indigo-500/20 to-violet-500/10",
    skills: ["VS Code", "Git", "Figma", "Notepad++"],
  },
  {
    id: "design",
    title: "DESIGN",
    subtitle: "Human-Centered Product Craft",
    iconName: "palette",
    accent: "from-fuchsia-500/20 to-blue-500/10",
    skills: ["UI/UX Design", "Interface Design", "Responsive Design"],
  },
];

export const MARQUEE_ROW_ONE: string[] = [
  "PYTHON",
  "ARTIFICIAL INTELLIGENCE",
  "MACHINE LEARNING",
  "GENERATIVE AI",
  "DATA SCIENCE",
  "REACT",
];

export const MARQUEE_ROW_TWO: string[] = [
  "DOCKER",
  "KUBERNETES",
  "IOT",
  "FLASK",
  "GIT",
  "DEVOPS",
];
