export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
  notes?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: "Award" | "Academic" | "Certification" | "Competition";
  description: string;
}

export const educationList: EducationItem[] = [
  {
    id: "vit",
    institution: "Vidyalankar Institute of Technology, Mumbai",
    degree: "B.Tech — Information Technology",
    period: "2023 – 2027",
    scoreLabel: "CGPI",
    scoreValue: "9.84 / 10",
    location: "Mumbai, India",
    notes: "Perfect 10.00 SGPA achieved in Semesters II, IV, and VI.",
  },
  {
    id: "vaze",
    institution: "V G Vaze College, Mulund",
    degree: "Higher Secondary Certificate (HSC — Maharashtra Board)",
    period: "2023",
    scoreLabel: "Score",
    scoreValue: "70.83%",
    location: "Mumbai, India",
  },
  {
    id: "padwal",
    institution: "S B M Padwal School, Thane",
    degree: "Secondary School Certificate (SSC — Maharashtra Board)",
    period: "2021",
    scoreLabel: "Score",
    scoreValue: "97.60%",
    location: "Thane, India",
  },
];

export const achievementsList: AchievementItem[] = [
  {
    id: "navonmesh",
    title: "Second Prize — Best Project, NAVONMESH 2026",
    issuer: "Vidyalankar Institute of Technology, Mumbai",
    category: "Award",
    description:
      "Awarded Second Prize at the annual engineering project exhibition for ResearchMind, our evidence-grounded multi-agent RAG research assistant.",
  },
  {
    id: "sgpa",
    title: "Academic Excellence — Perfect 10.00 SGPA (Semesters II, IV & VI)",
    issuer: "Vidyalankar Institute of Technology / University of Mumbai",
    category: "Academic",
    description:
      "Maintained a cumulative CGPI of 9.84 across B.Tech Information Technology with three perfect 10.00 semester GPAs.",
  },
  {
    id: "codesprint",
    title: "Top 5 Finalist — CodeSprint Hackathon",
    issuer: "CSI-VIT (Computer Society of India, VIT Chapter)",
    category: "Competition",
    description:
      "Ranked among the top five finalist teams in the CSI-VIT competitive software development hackathon.",
  },
  {
    id: "iitb",
    title: "Offline Course — Microwave Satellite Data Processing",
    issuer: "IIT Bombay",
    category: "Certification",
    description:
      "Completed the intensive offline technical course on microwave satellite data processing conducted by IIT Bombay.",
  },
  {
    id: "tcs-ion",
    title: "TCS iON Career Edge — Young Professional",
    issuer: "TCS iON",
    category: "Certification",
    description:
      "Completed foundational professional skills and technical readiness certification via TCS iON.",
  },
];
