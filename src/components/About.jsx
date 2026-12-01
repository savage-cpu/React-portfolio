                    import { skills } from "../data/portFolioData";

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-4">About Me</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            I am a detail-oriented developer focused on turning complex ideas into clean, intuitive user interfaces.
            Using React and modern JavaScript, I prioritize performance, maintainable code, and seamless mobile experiences.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Currently seeking frontend or full-stack software engineering roles where I can contribute to impactful products and grow alongside a collaborative team.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-4">Technical Skills</h3>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-2 rounded-lg text-sm font-medium bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
