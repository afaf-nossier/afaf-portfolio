
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/profile";

const cardAccents = [
  { line: "bg-sky-400", titleHover: "group-hover:text-sky-400", borderHover: "hover:border-sky-400/50" },
  { line: "bg-emerald-400", titleHover: "group-hover:text-emerald-400", borderHover: "hover:border-emerald-400/50" },
  { line: "bg-amber-400", titleHover: "group-hover:text-amber-400", borderHover: "hover:border-amber-400/50" },
  { line: "bg-violet-400", titleHover: "group-hover:text-violet-400", borderHover: "hover:border-violet-400/50" },
  { line: "bg-rose-400", titleHover: "group-hover:text-rose-400", borderHover: "hover:border-rose-400/50" },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-kicker">Skills &amp; Experience</p>
      <h2 className="section-title">What I work with</h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const accent = cardAccents[index % cardAccents.length];

          return (
            <div
              key={group.title}
              className={`card group relative overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1.5 ${accent.borderHover}`}
            >
              <h3 className={`mb-4 text-lg font-semibold text-white transition-colors duration-500  `}>
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
              <span
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${accent.line}`}
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>

      <h3 className="mt-16 text-2xl font-semibold text-white">Training &amp; Experience</h3>
      <ol className="mt-8 space-y-8 border-l border-white/10 pl-6">
        {experience.map((job) => (
          <li key={job.title} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-sm font-medium text-accent">{job.period}</p>
            <h4 className="mt-1 text-lg font-semibold text-white">{job.title}</h4>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed">{job.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}