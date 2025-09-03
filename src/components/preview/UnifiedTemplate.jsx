import React, { forwardRef } from "react";

/** One-column family; variant controls typography/dividers/spacing */
const VARS = {
  pro:      { nameSize: "text-3xl", role: "text-base text-neutral-700", headPad: "pb-2",  title: "section-title font-semibold uppercase tracking-wide text-sm", div: "border-t border-neutral-200", body: "text-[13px] leading-relaxed" },
  elegant:  { nameSize: "text-[34px] tracking-tight", role: "text-[15px] text-neutral-700", headPad: "pb-3", title: "section-title font-semibold tracking-wide text-sm", div: "border-t border-neutral-300", body: "text-[13px] leading-relaxed" },
  compact:  { nameSize: "text-2xl", role: "text-sm text-neutral-600", headPad: "pb-1",  title: "section-title font-semibold uppercase tracking-wider text-[12px]", div: "border-t border-neutral-200", body: "text-[12.5px] leading-snug" },
  spacious: { nameSize: "text-3xl", role: "text-base text-neutral-700", headPad: "pb-4", title: "section-title font-semibold uppercase tracking-wide text-sm", div: "border-t-2 border-neutral-200", body: "text-[13.5px] leading-7" },
  air:      { nameSize: "text-3xl", role: "text-base text-neutral-600", headPad: "pb-3", title: "section-title font-semibold uppercase tracking-widest text-[12px]", div: "border-t border-neutral-100", body: "text-[13px] leading-7" },
  mono:     { nameSize: "text-3xl", role: "text-sm text-neutral-700", headPad: "pb-2",  title: "section-title font-semibold uppercase tracking-wide text-sm", div: "border-t border-neutral-200", body: "text-[12.5px] leading-relaxed font-mono" },
  serif:    { nameSize: "text-[32px]", role: "text-base text-neutral-700", headPad: "pb-3", title: "section-title font-semibold uppercase tracking-wide text-sm", div: "border-t border-neutral-200", body: "text-[13px] leading-relaxed font-serif" },
  bold:     { nameSize: "text-4xl font-bold", role: "text-base font-semibold text-neutral-700", headPad: "pb-2", title: "section-title font-bold uppercase tracking-wider text-sm", div: "border-t-2 border-neutral-300", body: "text-[13px] leading-relaxed" },
  thin:     { nameSize: "text-[30px] font-light", role: "text-[15px] text-neutral-600", headPad: "pb-2", title: "section-title font-medium uppercase tracking-widest text-[12px]", div: "border-t border-neutral-200", body: "text-[13px] leading-6" },
  soft:     { nameSize: "text-[32px]", role: "text-base text-neutral-700", headPad: "pb-3", title: "section-title font-semibold uppercase tracking-wide text-sm text-neutral-700", div: "border-t border-neutral-200", body: "text-[13.5px] leading-7" },
  lined:    { nameSize: "text-3xl", role: "text-sm text-neutral-700", headPad: "pb-2 border-b border-neutral-300", title: "section-title font-semibold uppercase tracking-wide text-sm", div: "border-t border-neutral-200", body: "text-[13px] leading-relaxed" },
  rule:     { nameSize: "text-[33px]", role: "text-[15px] text-neutral-700", headPad: "pb-3", title: "section-title font-semibold uppercase tracking-wide text-sm", div: "border-b border-neutral-200", body: "text-[13px] leading-relaxed" },
};

const UnifiedTemplate = forwardRef(({ data, variant = "pro" }, ref) => {
  const v = VARS[variant] || VARS.pro;
  const B = data.basics || {};
  const Links = (data.links || []).filter((l) => l.label && l.url);

  return (
    <div ref={ref} className="bg-white text-black print:bg-white">
      <div className="mx-auto w-[210mm] min-h-[297mm] p-8">
        {/* Header */}
        <header className={`${v.headPad} text-center`}>
          <h1 className={`${v.nameSize} tracking-tight`}>{B.name || "Your Name"}</h1>
          <p className={`${v.role}`}>{B.role || "Role / Title"}</p>
          <p className="mt-1 text-sm wrap-anywhere">
            {(B.email || "you@example.com")} · {(B.phone || "+91-00000-00000")} · {(B.location || "City, Country")}
          </p>
          {Links.length > 0 && (
            <p className="mt-1 text-sm wrap-anywhere">
              {Links.map((l, i) => (
                <span key={l.id}>
                  <a href={l.url} className="underline">{l.label}</a>
                  {i < Links.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
          )}
        </header>

        {/* Summary */}
        {B.summary?.trim() && (
          <section className="mt-5">
            <h2 className={v.title}>Professional Summary</h2>
            <p className={`mt-1 ${v.body}`}>{B.summary}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience?.length > 0 && (
          <section className="mt-5">
            <h2 className={v.title}>Experience</h2>
            <div className="mt-2 space-y-3">
              {data.experience.map((x) => (
                <div key={x.id} className="avoid-break">
                  <div className="flex justify-between">
                    <p className="font-medium">{x.title || "Title"} · {x.company || "Company"}</p>
                    <p className="text-sm">{[x.start, x.end].filter(Boolean).join(" – ")}</p>
                  </div>
                  {(x.bullets || []).filter(Boolean).length > 0 && (
                    <ul className={`mt-1 list-disc ml-5 ${v.body}`}>
                      {x.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects?.length > 0 && (
          <section className="mt-5">
            <h2 className={v.title}>Projects</h2>
            <div className="mt-2 space-y-3">
              {data.projects.map((p) => (
                <div key={p.id} className="avoid-break">
                  <p className="font-medium wrap-anywhere">
                    {p.name || "Project"}{" "}
                    {p.link && <a className="underline text-[13px]" href={p.link}>({p.link})</a>}
                  </p>
                  {p.tagline && <p className={`${v.body}`}>{p.tagline}</p>}
                  {(p.bullets || []).filter(Boolean).length > 0 && (
                    <ul className={`mt-1 list-disc ml-5 ${v.body}`}>
                      {p.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education?.length > 0 && (
          <section className="mt-5">
            <h2 className={v.title}>Education</h2>
            <div className="mt-2 space-y-3">
              {data.education.map((e) => (
                <div key={e.id} className="avoid-break">
                  <div className="flex justify-between">
                    <p className="font-medium">{e.degree || "Degree"} · {e.school || "School"}</p>
                    <p className="text-sm">{[e.start, e.end].filter(Boolean).join(" – ")}</p>
                  </div>
                  {e.details && <p className={`${v.body}`}>{e.details}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {data.skills?.length > 0 && (
          <section className="mt-5">
            <h2 className={v.title}>Skills</h2>
            <p className={`mt-1 ${v.body}`}>{data.skills.join(" · ")}</p>
          </section>
        )}

        <div className={`mt-6 ${v.div}`} />
      </div>
    </div>
  );
});

export default UnifiedTemplate;
