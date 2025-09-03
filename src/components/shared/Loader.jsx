export default function Loader({label="Working..."}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="inline-block h-4 w-4 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
      <span>{label}</span>
    </div>
  );
}
