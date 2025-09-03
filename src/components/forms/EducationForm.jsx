import { useResume, uid } from "../../context/useResumeStore";
import { Input, Textarea } from "../shared/Field";
import BadgeButton from "../shared/BadgeButton";

export default function EducationForm() {
  const { data, updateItem, pushItem, removeItem } = useResume();
  return (
    <div className="space-y-4">
      {data.education.map((x, i)=>(
        <div key={x.id} className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <Input label="School" value={x.school} onChange={(e)=>updateItem("education", i, {school:e.target.value})}/>
            <Input label="Degree" value={x.degree} onChange={(e)=>updateItem("education", i, {degree:e.target.value})}/>
            <Input label="Start" value={x.start} onChange={(e)=>updateItem("education", i, {start:e.target.value})}/>
            <Input label="End" value={x.end} onChange={(e)=>updateItem("education", i, {end:e.target.value})}/>
          </div>
          <Textarea label="Details (CGPA, coursework, honors)" value={x.details || ""} onChange={(e)=>updateItem("education", i, {details:e.target.value})}/>
          <div className="mt-2 flex justify-end"><BadgeButton variant="danger" onClick={()=>removeItem("education", i)}>Remove</BadgeButton></div>
        </div>
      ))}
      <BadgeButton variant="primary" onClick={()=>pushItem("education",{ id: uid(), school:"", degree:"", start:"", end:"", details:"" })}>+ Add education</BadgeButton>
    </div>
  );
}
