import srCyclesPlaceholder from "../assets/project-sr-cycles.svg";
import bankingPlaceholder from "../assets/project-banking.svg";
import placementPlaceholder from "../assets/project-placement.svg";
import nextstepPlaceholder from "../assets/project-nextstep.svg";
import fittrackPlaceholder from "../assets/project-fittrack.svg";

export interface ProjectItem {
  id: string;
  number: string;
  shortName: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  screenshot: string;
  screenshotAlt: string;
  achievement?: {
    award: string;
    prize: string;
    role: string;
  };
  /**
   * Add your live repository URL here once published (e.g. "https://github.com/username/repo").
   * Kept undefined until a real URL is supplied so no placeholder links masquerade as live repos.
   */
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "sr-cycles",
    number: "01",
    shortName: "SR CYCLES",
    title: "AI-Based Voice Enabled Rehabilitation Exercise Cycle",
    description:
      "Developed an AI-powered motorized rehabilitation exercise cycle designed to support limb movement and improve accessibility to physiotherapy for paralyzed and diabetic patients.",
    features: [
      "Voice-controlled resistance adjustment",
      "Motorized rehabilitation mechanism",
      "Microcontroller-based control",
      "Adaptive resistance modes",
      "LCD-based information display",
      "IoT-based system integration",
    ],
    technologies: ["AI/ML", "IoT", "ESP32", "Voice Recognition", "Embedded Systems"],
    screenshot: srCyclesPlaceholder,
    screenshotAlt:
      "Visual concept placeholder for SR Cycles AI-Based Voice Enabled Rehabilitation Exercise Cycle",
    achievement: {
      award: "First Place – State-Level Startup Spark Grand Challenge 2025",
      prize: "₹20,000",
      role: "Team Leader",
    },
  },
  {
    id: "banking-management",
    number: "02",
    shortName: "AI BANKING PLATFORM",
    title: "AI-Powered Banking Management System",
    description:
      "Developed an AI-powered banking management platform using DevOps practices to improve banking operations and transaction management.",
    features: [
      "Customer management",
      "Account management",
      "Transaction tracking",
      "Fund transfers",
      "AI-based fraud detection",
      "Transaction analytics",
      "Containerized deployment",
    ],
    technologies: ["Python", "AI", "Docker", "Kubernetes", "MySQL", "DevOps"],
    screenshot: bankingPlaceholder,
    screenshotAlt:
      "Visual concept placeholder for AI-Powered Banking Management System",
  },
  {
    id: "placement-prediction",
    number: "03",
    shortName: "PLACEMENT PREDICTOR",
    title: "Student Placement Prediction System",
    description:
      "Developed a machine learning-based application that predicts student placement outcomes using academic and skill-related information.",
    features: [
      "Student data processing",
      "Placement prediction",
      "Machine learning model integration",
      "Interactive web application",
      "Prediction results",
    ],
    technologies: ["Python", "Machine Learning", "Pandas", "Scikit-learn", "Streamlit"],
    screenshot: placementPlaceholder,
    screenshotAlt:
      "Visual concept placeholder for Student Placement Prediction System",
  },
  {
    id: "nextstep-ai",
    number: "04",
    shortName: "NEXTSTEP AI",
    title: "AI-Powered Career Intelligence Platform",
    description:
      "Designed an AI-powered career guidance concept to help students explore career opportunities, understand skill requirements, and plan their professional development.",
    features: [
      "AI-powered career exploration",
      "Skill gap & role requirement mapping",
      "Structured professional development planning",
      "Intelligent agent-guided workflows",
    ],
    technologies: ["Python", "Flask", "Generative AI", "AI Agents"],
    screenshot: nextstepPlaceholder,
    screenshotAlt:
      "Visual concept placeholder for NextStep AI Career Intelligence Platform",
  },
  {
    id: "fittrack",
    number: "05",
    shortName: "FITTRACK",
    title: "Personal Fitness Habit and Activity Tracker",
    description:
      "Developed a personal fitness tracking application to manage activity records, daily habits, and fitness progress.",
    features: [
      "Activity record logging",
      "Daily habit tracking",
      "Personal fitness progress visualization",
      "Clean low-friction interface design",
    ],
    technologies: ["Zoho Creator", "Application Development", "UI/UX"],
    screenshot: fittrackPlaceholder,
    screenshotAlt:
      "Visual concept placeholder for FitTrack Personal Fitness Habit and Activity Tracker",
  },
];
