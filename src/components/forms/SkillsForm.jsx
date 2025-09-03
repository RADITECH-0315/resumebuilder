import { useState } from "react";
import { useResume } from "../../context/useResumeStore";
import BadgeButton from "../shared/BadgeButton";
import { Input } from "../shared/Field";

export default function SkillsForm() {
  const { data, setSkills } = useResume();
  const [value, setValue] = useState("");
  const add = () => { if (!value.trim()) return; setSkills([...data.skills, value.trim()]); setValue(""); };
  const remove = (i) => setSkills(data.skills.filter((_, idx)=> idx !== i));
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input placeholder="e.g., TypeScript" value={value} onChange={(e)=>setValue(e.target.value)}/>
        <BadgeButton variant="primary" onClick={add}>Add</BadgeButton>
      </div>
      <div className="flex flex-wrap gap-2">
        {data.skills.map((s, i)=>(
          <span key={i} className="px-3 py-1 text-xs rounded-full border border-neutral-300 dark:border-neutral-700">
            {s} <button className="ml-1 text-red-500" onClick={()=>remove(i)}>×</button>
          </span>
        ))}
      </div>
      <p className="text-xs text-neutral-500">Tip: 8–14 concise skills. Match JD keywords.</p>
    </div>
  );
}
