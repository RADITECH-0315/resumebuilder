import React, { forwardRef } from "react";
const Minimal = forwardRef(({ data }, ref) => {
  const B = data.basics || {};
  const Links = (data.links || []).filter(l => l.label && l.url);
  return (
    <div ref={ref} className="bg-white text-black">
      <div className="mx-auto w-[210mm] min-h-[297mm] p-10">
        <h1 className="text-2xl font-semibold">{B.name || "Your Name"}</h1>
        <p className="text-sm">{B.role || "Role / Title"}</p>
        <p className="text-xs mt-1">{B.email || "you@example.com"} · {B.phone || "+91-00000-00000"} · {B.location || "City, Country"}</p>
        {Links.length>0 && <p className="text-xs">{Links.map((l,i)=>(<span key={l.id}><a className="underline" href={l.url}>{l.label}</a>{i<Links.length-1?" · ":""}</span>))}</p>}
        {B.summary && <p className="mt-3 text-[13px] leading-relaxed">{B.summary}</p>}
        <hr className="my-4"/>
        {data.experience?.length>0 && (
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wide">Experience</h2>
            <div className="mt-1 space-y-2">
              {data.experience.map(x=>(
                <div key={x.id}>
                  <div className="flex justify-between"><span className="font-medium">{x.title} — {x.company}</span><span className="text-xs">{x.start} – {x.end}</span></div>
                  <ul className="list-disc ml-5 text-[13px]">{(x.bullets||[]).filter(Boolean).map((b,i)=>(<li key={i}>{b}</li>))}</ul>
                </div>
              ))}
            </div>
          </section>
        )}
        {data.projects?.length>0 && (
          <section className="mt-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide">Projects</h2>
            <div className="mt-1 space-y-2">
              {data.projects.map(p=>(
                <div key={p.id}>
                  <span className="font-medium">{p.name}</span>{" "}
                  {p.link && <a className="underline text-xs" href={p.link}>({p.link})</a>}
                  {p.tagline && <p className="text-[13px]">{p.tagline}</p>}
                  <ul className="list-disc ml-5 text-[13px]">{(p.bullets||[]).filter(Boolean).map((b,i)=>(<li key={i}>{b}</li>))}</ul>
                </div>
              ))}
            </div>
          </section>
        )}
        {data.education?.length>0 && (
          <section className="mt-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide">Education</h2>
            {data.education.map(e=>(
              <div key={e.id} className="flex justify-between text-[13px]"><span className="font-medium">{e.degree} — {e.school}</span><span>{e.start} – {e.end}</span></div>
            ))}
          </section>
        )}
        {data.skills?.length>0 && (
          <section className="mt-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide">Skills</h2>
            <p className="text-[13px]">{data.skills.join(" · ")}</p>
          </section>
        )}
      </div>
    </div>
  );
});
export default Minimal;
