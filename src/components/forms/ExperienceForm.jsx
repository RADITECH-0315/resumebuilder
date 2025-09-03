import { useResume, uid } from "../../context/useResumeStore";
import { Input, Textarea } from "../shared/Field";
import BadgeButton from "../shared/BadgeButton";

function Bullets({ list, onChange }) {
  const update = (i, v) => { const next = [...list]; next[i] = v; onChange(next); };
  const add = () => onChange([...(list || []), ""]);
  const remove = (i) => onChange(list.filter((_,idx)=>idx!==i));
  return (
    <div className="space-y-2">
      {(list || [""]).map((b, i)=>(
        <div key={i} className="flex gap-2">
          <Textarea rows={2} value={b} onChange={(e)=>update(i,e.target.value)} className="flex-1"/>
          <BadgeButton variant="danger" onClick={()=>remove(i)}>–</BadgeButton>
        </div>
      ))}
      <BadgeButton variant="primary" onClick={add}>+ Bullet</BadgeButton>
      <p className="text-xs text-neutral-500">Action verb + task + metric (e.g., “Reduced TTFB by 45%”).</p>
    </div>
  );
}

export default function ExperienceForm() {
  const { data, updateItem, pushItem, removeItem } = useResume();
  const items = data.experience;

  return (
    <div className="space-y-4">
      {items.map((x, i)=>(
        <div key={x.id} className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <Input label="Company" value={x.company} onChange={(e)=>updateItem("experience", i, {company:e.target.value})}/>
            <Input label="Title" value={x.title} onChange={(e)=>updateItem("experience", i, {title:e.target.value})}/>
            <Input label="Start" value={x.start} onChange={(e)=>updateItem("experience", i, {start:e.target.value})}/>
            <Input label="End" value={x.end} onChange={(e)=>updateItem("experience", i, {end:e.target.value})}/>
          </div>
          <div className="mt-3"><Bullets list={x.bullets || [""]} onChange={(list)=>updateItem("experience", i, {bullets:list})}/></div>
          <div className="mt-2 flex justify-end"><BadgeButton variant="danger" onClick={()=>removeItem("experience", i)}>Remove</BadgeButton></div>
        </div>
      ))}
      <BadgeButton variant="primary" onClick={()=>pushItem("experience", { id: uid(), company:"", title:"", start:"", end:"", bullets:[""] })}>+ Add experience</BadgeButton>
    </div>
  );
}
