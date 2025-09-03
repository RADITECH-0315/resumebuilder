import { useResume, uid } from "../../context/useResumeStore";
import { Input } from "../shared/Field";
import BadgeButton from "../shared/BadgeButton";
import { isUrl } from "../../utils/validation";

export default function LinksForm() {
  const { data, pushItem, updateItem, removeItem } = useResume();
  const items = data.links;

  return (
    <div className="space-y-3">
      {items.map((x, i) => (
        <div key={x.id} className="grid sm:grid-cols-2 gap-3">
          <Input label="Label" value={x.label} onChange={(e)=>updateItem("links", i, {label:e.target.value})}/>
          <div className="flex items-end gap-2">
            <Input label="URL" value={x.url} onChange={(e)=>updateItem("links", i, {url:e.target.value})} ok={isUrl(x.url)} hint="Enter a valid URL (https://...)"/>
            <BadgeButton variant="danger" onClick={()=>removeItem("links", i)}>Remove</BadgeButton>
          </div>
        </div>
      ))}
      <BadgeButton variant="primary" onClick={()=>pushItem("links",{id:uid(),label:"",url:""})}>+ Add link</BadgeButton>
    </div>
  );
}
