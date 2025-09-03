import { useResume } from "../../context/useResumeStore";
import { Input, Textarea } from "../shared/Field";
import { basicsValidity } from "../../utils/validation";

export default function PersonalForm() {
  const { data, setBasics, setJD } = useResume();
  const b = data.basics;
  const v = basicsValidity(b);

  return (
    <div className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <Input label="Full Name" value={b.name} onChange={(e)=>setBasics({name:e.target.value})} ok={v.name}/>
        <Input label="Role / Title" value={b.role} onChange={(e)=>setBasics({role:e.target.value})} ok={v.role}/>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <Input label="Email" value={b.email} onChange={(e)=>setBasics({email:e.target.value})} ok={v.email} hint="Use a valid business email"/>
        <Input label="Phone" value={b.phone} onChange={(e)=>setBasics({phone:e.target.value})} ok={v.phone} hint="Numbers only, 10–15 digits"/>
        <Input label="Location" value={b.location} onChange={(e)=>setBasics({location:e.target.value})} ok={v.location}/>
      </div>
      <Textarea label="Professional Summary" rows={5} value={b.summary} onChange={(e)=>setBasics({summary:e.target.value})} ok={v.summary}/>
      <div className="pt-3">
        <Textarea label="(Optional) Paste Job Description for ATS check" rows={4} value={data.jobDescription || ""} onChange={(e)=>setJD(e.target.value)} />
      </div>
      <p className="text-xs text-neutral-500">Tip: Keep 2–4 lines. Quantify impact (e.g., “Improved load time by 32%”).</p>
    </div>
  );
}
