import React, { forwardRef } from "react";
const ATSClassic = forwardRef(({ data }, ref) => {
  const B = data.basics || {};
  const Links = (data.links || []).filter(l => l.label && l.url);
  return (
    <div ref={ref} className="bg-white text-black print:bg-white">
      <div className="mx-auto w-[210mm] min-h-[297mm] p-8">
        <header className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight">{B.name || "Your Name"}</h1>
          <p className="mt-1">{B.role || "Role / Title"}</p>
          <p className="mt-1 text-sm">
            {(B.email || "you@example.com")} · {(B.phone || "+91-00000-00000")} · {(B.location || "City, Country")}
          </p>
          {Links.length > 0 && (
            <p className="mt-1 text-sm">
              {Links.map((l, i)=>(
                <span key={l.id}><a href={l.url} className="underline">{l.label}</a>{i < Links.length-1 ? " · " : ""}</span>
              ))}
            </p>
          )}
        </header>

        {B.summary?.trim() && (
          <section className="mt-5">
            <h2 className="font-semibold uppercase tracking-wide text-sm">Professional Summary</h2>
            <p className="mt-1 text-[13px] leading-relaxed">{B.summary}</p>
          </section>
        )}

        {data.experience?.length > 0 && (
          <section className="mt-5">
            <h2 className="font-semibold uppercase tracking-wide text-sm">Experience</h2>
            <div className="mt-2 space-y-3">
              {data.experience.map((x)=>(
                <div key={x.id}>
                  <div className="flex justify-between">
                    <p className="font-medium">{x.title || "Title"} · {x.company || "Company"}</p>
                    <p className="text-sm">{[x.start, x.end].filter(Boolean).join(" – ")}</p>
                  </div>
                  {(x.bullets || []).filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-disc ml-5 text-[13px] leading-relaxed">
                      {x.bullets.filter(Boolean).map((b, i)=>(<li key={i}>{b}</li>))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {data.projects?.length > 0 && (
          <section className="mt-5">
            <h2 className="font-semibold uppercase tracking-wide text-sm">Projects</h2>
            <div className="mt-2 space-y-3">
              {data.projects.map((p)=>(
                <div key={p.id}>
                  <p className="font-medium">
                    {p.name || "Project"} {p.link && <a className="underline text-[13px]" href={p.link}>({p.link})</a>}
                  </p>
                  {p.tagline && <p className="text-[13px]">{p.tagline}</p>}
                  {(p.bullets || []).filter(Boolean).length > 0 && (
                    <ul className="list-disc ml-5 text-[13px] leading-relaxed">
                      {p.bullets.filter(Boolean).map((b, i)=>(<li key={i}>{b}</li>))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {data.education?.length > 0 && (
          <section className="mt-5">
            <h2 className="font-semibold uppercase tracking-wide text-sm">Education</h2>
            <div className="mt-2 space-y-3">
              {data.education.map((e)=>(
                <div key={e.id}>
                  <div className="flex justify-between">
                    <p className="font-medium">{e.degree || "Degree"} · {e.school || "School"}</p>
                    <p className="text-sm">{[e.start, e.end].filter(Boolean).join(" – ")}</p>
                  </div>
                  {e.details && <p className="text-[13px]">{e.details}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {data.skills?.length > 0 && (
          <section className="mt-5">
            <h2 className="font-semibold uppercase tracking-wide text-sm">Skills</h2>
            <p className="mt-1 text-[13px]">{data.skills.join(" · ")}</p>
          </section>
        )}
      </div>
    </div>
  );
});
export default ATSClassic;
