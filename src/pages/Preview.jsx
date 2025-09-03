import { useParams, Link } from "react-router-dom";
import { useRef, useMemo, useState } from "react";
import { useResume } from "../context/useResumeStore";
import { extractKeywords, scoreKeywords } from "../utils/ats";
import { getTemplateById } from "../components/preview/registry";
import { downloadAsPDF } from "../utils/pdf"; // <-- uses html2canvas + jsPDF

export default function Preview() {
  const { tpl } = useParams();
  const { data } = useResume();

  const meta = getTemplateById(tpl);
  const TplComponent = meta.component;

  // Ref to the exact A4 wrapper that we want to export
  const resumeRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const safeName = (data?.basics?.name || "Resume")
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "_");
      await downloadAsPDF(resumeRef.current, `${safeName}_${meta.id}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  // ATS score helpers
  const resumeText = JSON.stringify(data).toLowerCase();
  const hasJD = !!(data.jobDescription && data.jobDescription.trim());
  const keywords = useMemo(
    () => (hasJD ? extractKeywords(data.jobDescription) : []),
    [data.jobDescription, hasJD]
  );
  const { score, missing } = useMemo(
    () =>
      hasJD
        ? scoreKeywords(keywords, resumeText)
        : { score: 0, missing: [] },
    [keywords, resumeText, hasJD]
  );

  return (
    <main className="max-w-[1100px] mx-auto px-4 py-8 grid lg:grid-cols-[1fr,320px] gap-8">
      {/* LEFT: resume canvas (A4) */}
      <section className="card p-2">
        <div
          ref={resumeRef}
          className="pdf-clean bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden"
          style={{
            width: "210mm",
            minWidth: "210mm",
            height: "297mm", // exact A4 portrait
          }}
        >
          <TplComponent data={data} {...(meta.props || {})} />
        </div>
      </section>

      {/* RIGHT: actions / ATS helper */}
      <aside className="space-y-4">
        <div className="card p-5">
          <h3 className="font-semibold">Export</h3>
          <p className="text-sm text-neutral-500">
            Looks good? Download a crisp PDF.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              className="btn"
              onClick={handleDownload}
              disabled={downloading}
            >
              {downloading ? "Generating…" : "Download PDF"}
            </button>
            <Link className="rounded-xl border px-4 py-2" to="/templates">
              Back to templates
            </Link>
          </div>
        </div>

        {hasJD && (
          <div className="card p-5">
            <h3 className="font-semibold">ATS Helper</h3>
            <p className="text-sm text-neutral-500">
              Score: <span className="font-semibold">{score}%</span>
            </p>
            <p className="text-sm mt-2">Missing keywords:</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {(missing.length ? missing : ["—"]).map((k, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs rounded-full border border-neutral-300 dark:border-neutral-700"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="card p-5">
          <h3 className="font-semibold">Template</h3>
          <p className="text-sm text-neutral-500">{meta.name}</p>
        </div>
      </aside>
    </main>
  );
}
