
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portFolioData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0f172a]">
      <div className="max-w-5xl mx-auto px-6 py-10">

        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">

          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {personalInfo.name}
              <span className="text-emerald-500">.</span>
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Building modern digital experiences.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-500 hover:text-emerald-500 transition"
            >
              <FaGithub className="w-5 h-5"/> 
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 hover:text-emerald-500 transition"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="text-slate-500 hover:text-emerald-500 transition"
            >
              <Mail className="w-5 h-5" />
            </a>

            <a
              href="#"
              aria-label="Back to top"
              className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>

        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 mt-8 pt-6 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
