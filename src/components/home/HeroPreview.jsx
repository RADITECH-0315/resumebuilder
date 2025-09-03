import { motion } from "framer-motion";
import REGISTRY from "../../components/preview/registry";

// Tiny demo data so the home page always shows something pleasant
const demo = {
  basics: {
    name: "DINESH KUMAR.S",
    role: "SOFTWARE ENGINEER",
    email: "dineshkumar.dev@example.com",
    phone: "08072356094",
    location: "Chennai, India",
    summary:
      "Passionate software engineer with experience building scalable web apps. Skilled in React, Node.js, and cloud tech. Proven ability to improve performance and deliver user-friendly solutions.",
  },
  links: [
    { id: "l1", label: "LinkedIn", url: "https://linkedin.com/in/sample" },
    { id: "l2", label: "GitHub", url: "https://github.com/sample" },
  ],
  experience: [
    {
      id: "e1",
      title: "Frontend Developer",
      company: "RadiTech Solutions",
      start: "Jan 2021",
      end: "Present",
      bullets: [
        "Maintained a resume builder platform serving 5,000+ users with React and Zustand.",
        "Improved page load performance by 40% by lazy loading and code splitting.",
      ],
    },
    {
      id: "e2",
      title: "Software Intern",
      company: "CodeWorks Pvt Ltd",
      start: "Jun 2020",
      end: "Dec 2020",
      bullets: [
        "Built internal dashboards with React and Chart.js; improved data entry coverage by 25%.",
      ],
    },
  ],
  projects: [
    {
      id: "p1",
      name: "SafeVision — AI Content Monitor",
      link: "https://github.com/sample/safevision",
      tagline: "Mobile-first AI system for safe browsing.",
      bullets: [
        "Built a TensorFlow Lite model for on-device moderation; 90% accuracy.",
        "Integrated AES-256 encryption for secure storage of logs.",
      ],
    },
  ],
  education: [
    {
      id: "ed1",
      degree: "B.Tech — Computer Science & Engineering",
      school: "Anna University, Chennai",
      start: "2016",
      end: "2020",
    },
  ],
  skills: ["JavaScript", "React", "TypeScript", "Node.js", "AWS", "Python"],
};

export default function HeroPreview() {
  // pick a clean template for the hero (Minimal looks great at small scale)
  const meta = REGISTRY.find((t) => t.id === "minimal") || REGISTRY[0];
  const Tpl = meta.component;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative"
    >
      <div className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white shadow-2xl overflow-hidden">
        {/* Scale the real A4 resume down so it fits nicely in the hero */}
        <div
          className="origin-top-left"
          style={{
            transform: "scale(0.48)",
            width: "210mm",
            height: "297mm",
          }}
        >
          <Tpl data={demo} {...(meta.props || {})} />
        </div>
      </div>
      {/* soft glow */}
      <div className="absolute -inset-6 -z-10 rounded-[28px] bg-gradient-to-r from-indigo-200/40 to-fuchsia-200/40 blur-2xl" />
    </motion.div>
  );
}
