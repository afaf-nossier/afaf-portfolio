import { Github, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

// Renders a link button, or a greyed-out one while the URL is still "#"
function LinkButton({ href, Icon, children }) {
  const base = "inline-flex items-center gap-2 text-sm font-medium transition";

  if (!href || href === "#") {
    return (
      <span className={`${base} cursor-not-allowed text-slate-600`} title="Link coming soon">
        <Icon size={16} />
        {children}
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${base} text-slate-300 hover:text-accent`}>
      <Icon size={16} />
      {children}
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <p className="section-kicker">Projects</p>
      <h2 className="section-title">Selected work</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="card flex flex-col transition hover:border-accent/40">
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{project.type}</p>
            <p className="mt-4 flex-1 text-sm leading-relaxed">{project.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-6 border-t border-white/10 pt-4">
              <LinkButton href={project.github} Icon={Github}>
                GitHub
              </LinkButton>
              <LinkButton href={project.demo} Icon={ExternalLink}>
                Live Demo
              </LinkButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
