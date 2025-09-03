import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TiltCard from "../components/home/TiltCard";
import FeatureTiles from "../components/home/FeatureTiles";
import TemplateCarousel from "../components/home/TemplateCarousel";
import REGISTRY from "../components/preview/registry";

// Demo data for previews (unchanged)
const demo = {
  basics: {
    name: "DINESH KUMAR.S",
    role: "SOFTWARE ENGINEER",
    email: "dinesh@example.com",
    phone: "+91 8072356094",
    location: "Chennai, India",
    summary:
      "Passionate engineer building scalable web apps with React, Node.js and cloud.",
  },
  links: [
    { id: "l1", label: "LinkedIn", url: "https://linkedin.com/in/demo" },
    { id: "l2", label: "GitHub", url: "https://github.com/demo" },
  ],
  experience: [
    {
      id: "e1",
      title: "Frontend Developer",
      company: "RadiTech",
      start: "Jan 2021",
      end: "Present",
      bullets: [
        "Optimized load time by 40%",
        "Shipped multi-template resume builder",
      ],
    },
  ],
  projects: [
    {
      id: "p1",
      name: "SafeVision — AI Content Monitor",
      link: "https://github.com/demo/safevision",
      tagline: "Mobile-first AI system for safe browsing.",
      bullets: [
        "TF-Lite model for on-device moderation",
        "AES-256 encryption for logs",
      ],
    },
  ],
  education: [
    { id: "ed1", degree: "B.Tech — CSE", school: "Anna University", start: "2016", end: "2020" },
  ],
  skills: ["JavaScript", "React", "TypeScript", "Node.js", "AWS"],
};

// A4 dimensions @ ~96dpi
const A4W = 794;
const A4H = 1122;

// Hero preview scale -> controls visible height of the card
const HERO_SCALE = 0.48;                    // adjust if you want taller/shorter
const HERO_H = Math.round(A4H * HERO_SCALE); // ~538px
const HERO_W = Math.round(A4W * HERO_SCALE); // ~381px

export default function Home() {
  return (
    <div className="relative bg-gradient-to-b from-white to-neutral-50 dark:from-neutral-950 dark:to-neutral-900 overflow-hidden">
      {/* floating neon blobs */}
      <div className="absolute -top-20 -left-20 w-[380px] h-[380px] rounded-full blob bg-fuchsia-400/40" />
      <div className="absolute -bottom-32 -right-10 w-[420px] h-[420px] rounded-full blob bg-indigo-400/40" />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-10 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Build <span className="text-gradient-anim">ATS-friendly</span><br />
            resumes in minutes.
          </h1>
          <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl">
            Real-time preview, multiple templates, ATS keyword helper, and one-click PDF export.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              to="/builder"
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow transition"
            >
              Start Building
            </Link>
            <a
              href="#templates"
              className="px-6 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 font-medium transition"
            >
              Explore Templates
            </a>
          </div>
          <FeatureTiles />
        </motion.div>

        {/* 3D Tilt live preview with fixed-height wrapper (no oversized column) */}
        <TiltCard className="relative rounded-[24px] border border-neutral-200 dark:border-neutral-800 bg-white shadow-2xl p-4">
          <div
            className="relative rounded-[16px] overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white"
            style={{ width: HERO_W, height: HERO_H }}
          >
            <div
              className="absolute top-0 left-0 origin-top-left"
              style={{
                transform: `scale(${HERO_SCALE})`,
                width: `${A4W}px`,
                height: `${A4H}px`,
                pointerEvents: "none",
              }}
            >
              {(() => {
                const meta = REGISTRY.find((t) => t.id === "modern") || REGISTRY[0];
                const Cmp = meta.component;
                return <Cmp data={demo} {...(meta.props || {})} />;
              })()}
            </div>
          </div>
        </TiltCard>
      </section>

      {/* Carousel */}
      <section id="templates" className="max-w-7xl mx-auto px-6 pb-20">
        <TemplateCarousel data={demo} />
      </section>
    </div>
  );
}
