import { useMemo, useState } from "react";
import { useResume } from "../context/useResumeStore";
import { extractKeywords, scoreKeywords } from "../utils/ats";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import REGISTRY from "../components/preview/registry";
import LazyPreview from "../components/preview/LazyPreview";

function Chips({ title, items, icon, colorClass }) {
  const [open, setOpen] = useState(false);
  const visible = open ? items : items.slice(0, 18);
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
      <p className={`text-sm flex items-center gap-2 ${colorClass}`}>{icon} {title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {(visible.length ? visible : ["—"]).map((k, i) => (
          <span key={`${k}-${i}`} className="px-2 py-1 text-xs rounded-full border border-neutral-300 dark:border-neutral-700 bg-white/70 dark:bg-neutral-900/60">
            {k}
          </span>
        ))}
      </div>
      {items.length > 18 && (
        <button
          className="mt-3 text-xs inline-flex items-center gap-1 rounded-lg px-2 py-1 border border-neutral-300 dark:border-neutral-700"
          onClick={() => setOpen(v => !v)}
        >
          {open ? <>Show less <ChevronUp size={14} /></> : <>Show more <ChevronDown size={14} /></>}
        </button>
      )}
    </div>
  );
}

export default function Templates() {
  const { data } = useResume();
  const resumeText = JSON.stringify(data).toLowerCase();
  const hasJD = !!(data.jobDescription && data.jobDescription.trim());
  const keywords = useMemo(() => hasJD ? extractKeywords(data.jobDescription) : [], [data.jobDescription, hasJD]);
  const { score, matched, missing } = useMemo(
    () => hasJD ? scoreKeywords(keywords, resumeText) : { score: 0, matched: [], missing: [] },
    [keywords, resumeText, hasJD]
  );

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Choose a template</h1>
          <p className="text-sm text-neutral-500">We filled your details automatically. Preview before download.</p>
        </div>
        {hasJD && (
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="text-xs opacity-70">ATS Score</p>
            <p className="text-2xl font-semibold">{score}%</p>
          </div>
        )}
      </div>

      {!hasJD && (
        <div className="mb-6 rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 text-sm text-neutral-600">
          Tip: paste a <b>job description</b> in the builder to get Matched/Missing keywords and an ATS score.
        </div>
      )}

      {hasJD && (
        <div className="mb-6 grid md:grid-cols-2 gap-4">
          <Chips title="Matched" items={matched} colorClass="text-emerald-600" icon={<CheckCircle size={16} className="text-emerald-600" />} />
          <Chips title="Missing (add where true)" items={missing} colorClass="text-amber-600" icon={<AlertTriangle size={16} className="text-amber-600" />} />
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {REGISTRY.map((t, idx) => {
          const CardCmp = t.component;
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 bg-white dark:bg-neutral-900"
            >
              <div className="aspect-[4/3] mb-4 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white">
                <LazyPreview>
                  <div
                    className="origin-top-left"
                    style={{
                      transform: "scale(0.45)",
                      width: "210mm",
                      height: "297mm",
                      pointerEvents: "none",
                    }}
                  >
                    <CardCmp data={data} {...(t.props || {})} />
                  </div>
                </LazyPreview>
              </div>
              <h3 className="font-semibold">{t.name}</h3>
              <p className="text-sm text-neutral-500">Click to preview with your details.</p>
              <div className="mt-4 flex gap-2">
                <Link className="btn" to={`/preview/${t.id}`}>Preview</Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}
