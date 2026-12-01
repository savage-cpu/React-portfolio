
import { ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { projects } from "../data/portFolioData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
          My Work
        </p>

        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
          Featured Projects
        </h2>

        <p className="text-slate-600 dark:text-slate-400 mt-3">
          Here are some of the projects I've worked on.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border border-slate-200 dark:border-slate-800 rounded-xl p-6 bg-white dark:bg-[#1e293b] shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-3">
              {project.title}
            </h3>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 text-sm font-semibold">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  <FaGithub className="w-4 h-4" />  
                  Source Code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}