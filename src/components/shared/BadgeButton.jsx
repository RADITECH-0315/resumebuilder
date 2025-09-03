export default function BadgeButton({children, onClick, variant="neutral", type="button"}) {
  const map = {
    neutral: "border-neutral-300 dark:border-neutral-700",
    primary: "bg-blue-600 text-white hover:bg-blue-500 border-blue-600",
    danger: "border-red-400 text-red-600 dark:text-red-400",
  };
  return (
    <button type={type} onClick={onClick} className={`text-xs rounded-full border px-3 py-1 transition ${map[variant]}`}>
      {children}
    </button>
  );
}
