// src/components/forms/ProjectsForm.jsx
import { useResume, uid } from "../../context/useResumeStore";
import { Input, Textarea } from "../shared/Field";
import BadgeButton from "../shared/BadgeButton";
import { isUrl } from "../../utils/validation";

function Bullets({ list, onChange }) {
  const update = (i, v) => { const n=[...list]; n[i]=v; onChange(n); };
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
    </div>
  );
}

export default function ProjectsForm() {
  const { data, updateItem, pushItem, removeItem } = useResume();
  const items = data.projects;

  return (
    <div className="space-y-4">
      {items.map((x, i)=>(
        <div key={x.id} className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <Input label="Project Name" value={x.name} onChange={(e)=>updateItem("projects", i, {name:e.target.value})}/>
            <Input label="Link" value={x.link} onChange={(e)=>updateItem("projects", i, {link:e.target.value})} ok={isUrl(x.link)} hint="https://..."/>
          </div>

          {/* 👇 This wrapper guarantees vertical spacing between tagline and bullets */}
          <div className="space-y-3 mt-2">
            <Input
              label="Tagline"
              value={x.tagline}
              onChange={(e)=>updateItem("projects", i, {tagline:e.target.value})}
            />
            <Bullets
              list={x.bullets || [""]}
              onChange={(list)=>updateItem("projects", i, {bullets:list})}
            />
          </div>

          <div className="mt-3 flex justify-end">
            <BadgeButton variant="danger" onClick={()=>removeItem("projects", i)}>Remove</BadgeButton>
          </div>
        </div>
      ))}
      <BadgeButton variant="primary" onClick={()=>pushItem("projects",{ id: uid(), name:"", link:"", tagline:"", bullets:[""] })}>
        + Add project
      </BadgeButton>
    </div>
  );
}
