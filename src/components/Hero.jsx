
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin} from "react-icons/fa";
import { personalInfo } from "../data/portFolioData";

export default function Hero() {
    return (
        <section className="max-w-5xl mx-auto px-6 pt-24 pb-20">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">
                Available for opportunities
            </p>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
                Hi, I'm {personalInfo.name}.
            </h1>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-600 dark:text-slate-300 mb-6">
                {personalInfo.role}
            </h2>

            <p className="max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                {personalInfo.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
                <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-900 transition"
                >
                    View Projects
                    <ArrowRight className="w-4 h-4" />
                </a>

                <a
                    href="#contact"
                    className="px-6 py-3 rounded-lg font-semibold border border-slate-900 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-600 dark:hover:border-emerald-400 transition"
                >
                    Contact Me
                </a>

                <div className="flex items-center gap-3 ml-2">
                    <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Github"
                        className="p-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                    >
                        <FaGithub className="w-5 h-5"/> 
                    </a>

                    <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="p-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                    >
                        <FaLinkedin className="w-5 h-5" /> 
                    </a>
                </div>
            </div>
        </section>
    );
}