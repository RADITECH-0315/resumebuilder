import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

function StatusIcon({ok}) {
  if (ok === undefined) return null;
  return ok ? <CheckCircle size={16} className="text-emerald-600" /> : <XCircle size={16} className="text-red-500" />;
}
export function Input({ label, hint, ok, className="", ...props }) {
  return (
    <label className={`block space-y-1 ${className}`}>
      {label && <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">{label}<StatusIcon ok={ok}/></span>}
      <input className="block w-full rounded-xl border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900" {...props} />
      {hint && ok === false && (<p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={14}/>{hint}</p>)}
    </label>
  );
}
export function Textarea({ label, hint, ok, rows=4, className="", ...props }) {
  return (
    <label className={`block space-y-1 ${className}`}>
      {label && <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">{label}<StatusIcon ok={ok}/></span>}
      <textarea rows={rows} className="block w-full rounded-xl border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900" {...props} />
      {hint && ok === false && (<p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle size={14}/>{hint}</p>)}
    </label>
  );
}
