import React, { forwardRef } from "react";

const TONES = {
  slate:   { sidebarBg: "bg-slate-50",   section: "text-slate-700",   chip: "border-slate-300" },
  neutral: { sidebarBg: "bg-neutral-50", section: "text-neutral-700", chip: "border-neutral-300" },
  stone:   { sidebarBg: "bg-stone-50",   section: "text-stone-700",   chip: "border-stone-300" },
  zinc:    { sidebarBg: "bg-zinc-50",    section: "text-zinc-700",    chip: "border-zinc-300" },
  sky:     { sidebarBg: "bg-sky-50",     section: "text-sky-700",     chip: "border-sky-300" },
};

const SidebarTemplate = forwardRef(({ data, variant = "slate" }, ref) => {
  const tone = TONES[variant] || TONES.slate;
  const B = data.basics || {};
  const Links = (data.links || []).filter((l) => l.label && l.url);

  return (
    <div ref={ref} className="bg-white text-black">
      <div className="mx-auto w-[210mm] min-h-[297mm] p-0 grid grid-cols-[30%_70%]">
        <aside className={`${tone.sidebarBg} p-6 border-r border-neutral-200`}>
          <h1 className="text-2xl font-semibold leading-tight">{B.name || "Your Name"}</h1>
          <p className="text-sm text-neutral-700">{B.role || "Role / Title"}</p>
          <div className="mt-2 text-[12.5px] leading-relaxed wrap-anywhere">
            <div>{B.email || "you@example.com"}</div>
            <div>{B.phone || "+91-00000-00000"}</div>
            <div>{B.location || "City, Country"}</div>
            {Links.length > 0 && (
              <div className="mt-1">
                {Links.map((l) => (
                  <div key={l.id}>
                    <a href={l.url} className="underline">{l.label}</a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {data.skills?.length > 0 && (
            <div className="mt-6">
              <h3 className={`section-title font-semibold uppercase tracking-wide text-[12px] ${tone.section}`}>Skills</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {data.skills.map((s, i) => (
                  <span key={i} className={`px-2 py-1 text-[11px] rounded-full border ${tone.chip}`}>{s}</span>
                ))}
              </div>
            </div>
          )}

          {B.summary?.trim() && (
            <div className="mt-6">
              <h3 className={`section-title font-semibold uppercase tracking-wide text-[12px] ${tone.section}`}>Summary</h3>
              <p className="text-[12.5px] leading-relaxed mt-1">{B.summary}</p>
            </div>
          )}
        </aside>

        <main className="p-8">
          {data.experience?.length > 0 && (
            <section>
              <h2 className={`section-title font-semibold uppercase tracking-wide text-sm ${tone.section}`}>Experience</h2>
              <div className="mt-2 space-y-3">
                {data.experience.map((x) => (
                  <div key={x.id} className="avoid-break">
                    <div className="flex justify-between">
                      <p className="font-medium">{x.title || "Title"} · {x.company || "Company"}</p>
                      <p className="text-sm">{[x.start, x.end].filter(Boolean).join(" – ")}</p>
                    </div>
                    {(x.bullets || []).filter(Boolean).length > 0 && (
                      <ul className="mt-1 list-disc ml-5 text-[13px] leading-relaxed">
                        {x.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects?.length > 0 && (
            <section className="mt-5">
              <h2 className={`section-title font-semibold uppercase tracking-wide text-sm ${tone.section}`}>Projects</h2>
              <div className="mt-2 space-y-3">
                {data.projects.map((p) => (
                  <div key={p.id} className="avoid-break">
                    <p className="font-medium wrap-anywhere">
                      {p.name || "Project"}{" "}
                      {p.link && <a className="underline text-[13px]" href={p.link}>({p.link})</a>}
                    </p>
                    {p.tagline && <p className="text-[13px]">{p.tagline}</p>}
                    {(p.bullets || []).filter(Boolean).length > 0 && (
                      <ul className="mt-1 list-disc ml-5 text-[13px] leading-relaxed">
                        {p.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education?.length > 0 && (
            <section className="mt-5">
              <h2 className={`section-title font-semibold uppercase tracking-wide text-sm ${tone.section}`}>Education</h2>
              <div className="mt-2 space-y-2">
                {data.education.map((e) => (
                  <div key={e.id} className="flex justify-between avoid-break">
                    <p className="font-medium">{e.degree || "Degree"} · {e.school || "School"}</p>
                    <p className="text-sm">{[e.start, e.end].filter(Boolean).join(" – ")}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
});

export default SidebarTemplate;
