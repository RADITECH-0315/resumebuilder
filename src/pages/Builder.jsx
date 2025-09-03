import { useMemo, useState } from "react";
import PersonalForm from "../components/forms/PersonalForm";
import LinksForm from "../components/forms/LinksForm";
import SkillsForm from "../components/forms/SkillsForm";
import ExperienceForm from "../components/forms/ExperienceForm";
import EducationForm from "../components/forms/EducationForm";
import ProjectsForm from "../components/forms/ProjectsForm";
import { useResume } from "../context/useResumeStore";
import { basicsValidity, allValid } from "../utils/validation";
import Modal from "../components/shared/Modal";
import BadgeButton from "../components/shared/BadgeButton";
import Loader from "../components/shared/Loader";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function Builder() {
  const { data, exportJSON, importJSONFromFile, reset } = useResume();
  const [checking, setChecking] = useState(false);
  const [invalidOpen, setInvalidOpen] = useState(false);
  const nav = useNavigate();

  const validity = useMemo(()=> basicsValidity(data.basics), [data.basics]);

  async function goTemplates() {
    setChecking(true);
    await new Promise(r => setTimeout(r, 400)); // small feel-good delay
    setChecking(false);
    if (!allValid(validity)) { setInvalidOpen(true); return; }
    toast.success("All good! Choose a template.");
    nav("/templates");
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* toolbar */}
      <div className="no-print flex flex-wrap items-center gap-2 mb-6">
        <button className="rounded-xl border px-4 py-2" onClick={exportJSON}>Export JSON</button>
        <label className="rounded-xl border px-4 py-2 cursor-pointer">
          Import JSON
          <input type="file" accept="application/json" className="hidden" onChange={(e)=> e.target.files?.[0] && importJSONFromFile(e.target.files[0])}/>
        </label>
        <BadgeButton variant="danger" onClick={reset}>Reset</BadgeButton>
        <span className="ml-auto text-sm text-neutral-600 dark:text-neutral-400">
          Words ~ {JSON.stringify(data).split(/\s+/).filter(Boolean).length}
        </span>
      </div>

      {/* forms */}
      <div className="grid lg:grid-cols-2 gap-8">
        <section className="space-y-6">
          <div className="card p-6"><h2 className="text-lg font-semibold mb-3">Basics</h2><PersonalForm /></div>
          <div className="card p-6"><h2 className="text-lg font-semibold mb-3">Links</h2><LinksForm /></div>
          <div className="card p-6"><div className="flex items-center justify-between mb-3"><h2 className="text-lg font-semibold">Skills</h2><span className="text-xs text-neutral-500">{(data.skills || []).length} items</span></div><SkillsForm /></div>
          <div className="card p-6"><h2 className="text-lg font-semibold mb-3">Experience</h2><ExperienceForm /></div>
          <div className="card p-6"><h2 className="text-lg font-semibold mb-3">Education</h2><EducationForm /></div>
          <div className="card p-6"><h2 className="text-lg font-semibold mb-3">Projects</h2><ProjectsForm /></div>
        </section>

        {/* right column: CTA card */}
        <section className="h-fit sticky top-24">
          <div className="card p-6">
            <h3 className="text-lg font-semibold">Ready?</h3>
            <p className="text-sm text-neutral-500">We’ll analyze your data and show multiple templates populated with your details.</p>
            <div className="mt-4 flex items-center gap-3">
              <button className="btn" onClick={goTemplates} disabled={checking}>
                {checking ? <Loader label="Checking details..." /> : "Build Resume"}
              </button>
            </div>
            {!allValid(validity) && <p className="mt-3 text-xs text-amber-600">Some required fields look incomplete — we’ll guide you.</p>}
          </div>
        </section>
      </div>

      {/* invalid modal */}
      <Modal open={invalidOpen} onClose={()=>setInvalidOpen(false)} title="Complete your basics">
        <ul className="text-sm list-disc ml-5">
          {!validity.name && <li>Add your Full Name</li>}
          {!validity.role && <li>Add your Role / Title</li>}
          {!validity.email && <li>Enter a valid Email</li>}
          {!validity.phone && <li>Enter a valid Phone (digits)</li>}
          {!validity.location && <li>Add your Location</li>}
          {!validity.summary && <li>Write a short professional summary</li>}
        </ul>
        <div className="mt-4 text-right">
          <button className="rounded-xl border px-4 py-2" onClick={()=>setInvalidOpen(false)}>Okay</button>
        </div>
      </Modal>
    </main>
  );
}
