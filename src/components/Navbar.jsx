
import { Sun, Moon, FileText } from "lucide-react";
import { personalInfo } from "../data/portFolioData";
import profileIcon from "../assets/icon.jpg";

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-[#fafafa]/80 dark:bg-[#0f172a]/80 backdrop-blur-md">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center">
          <img
            src={profileIcon}
            alt="Portfolio logo"
            className="w-11 h-11 rounded-full object-cover border-2 border-emerald-500"
          />
        </a>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">

          <a href="#projects" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
            Projects
          </a>

          <a href="#about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
            About
          </a>

          <a href="#contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
            Contact
          </a>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-400 transition"
          >
            <FileText className="w-4 h-4" />
            Resume
          </a>

          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle theme"
            className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:ring-2 hover:ring-emerald-500 transition cursor-pointer"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-emerald-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700" />
            )}
          </button>

        </div>
      </nav>
    </header>
  );
}
