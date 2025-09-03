import { motion } from "framer-motion";
import { CheckCircle, Search, FileText } from "lucide-react";

const FEATURES = [
  {
    icon: <CheckCircle className="w-6 h-6 text-blue-600" />,
    title: "Smart validation",
    desc: "Email, phone (E.164), URLs & dates gently checked as you type.",
  },
  {
    icon: <Search className="w-6 h-6 text-purple-600" />,
    title: "ATS keyword helper",
    desc: "Paste JD → see matched & missing keywords instantly.",
  },
  {
    icon: <FileText className="w-6 h-6 text-emerald-600" />,
    title: "One-click PDF export",
    desc: "Pick a template, preview with your data, download crisp PDF.",
  },
];

export default function FeatureTiles() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-12">
      {FEATURES.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/70 backdrop-blur hover:shadow-lg hover:-translate-y-1 transition"
        >
          <div className="mb-3">{f.icon}</div>
          <h3 className="font-semibold">{f.title}</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
