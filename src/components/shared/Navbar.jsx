import { Link, NavLink } from "react-router-dom";
import { Palette, FileText } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 dark:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold tracking-tight flex items-center gap-2">
          <FileText size={18}/> Resume Builder Pro
        </Link>
        <div className="flex items-center gap-2">
          <NavLink to="/" className={({isActive}) => `px-3 py-1.5 rounded-xl text-sm ${isActive ? "bg-neutral-100 dark:bg-neutral-800" : "hover:bg-neutral-100/60 dark:hover:bg-neutral-800/60"}`}>Home</NavLink>
          <NavLink to="/builder" className={({isActive}) => `px-3 py-1.5 rounded-xl text-sm ${isActive ? "bg-neutral-100 dark:bg-neutral-800" : "hover:bg-neutral-100/60 dark:hover:bg-neutral-800/60"}`}>Builder</NavLink>
          <NavLink to="/templates" className={({isActive}) => `px-3 py-1.5 rounded-xl text-sm flex items-center gap-1 ${isActive ? "bg-neutral-100 dark:bg-neutral-800" : "hover:bg-neutral-100/60 dark:hover:bg-neutral-800/60"}`}>
            <Palette size={16}/> Templates
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
