"use client";

import { useEffect, useState } from "react";
import { Home, User, BookOpen, Briefcase, MessageSquare } from "lucide-react";
import { navItems } from "@/data/profile";

const icons = {
  home: Home,
  about: User,
  skills: BookOpen,
  projects: Briefcase,
  contact: MessageSquare,
};

export default function FloatingNav() {
  const [active, setActive] = useState("home");

  // Watch each section and mark the one crossing the middle of the screen as active
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-navy-900/80 p-2 shadow-xl backdrop-blur-md"
    >
      <ul className="flex items-center gap-1 sm:gap-2">
        {navItems.map(({ id, label }) => {
          const Icon = icons[id];
          const isActive = active === id;

          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-label={label}
                title={label}
                onClick={() => setActive(id)}
                className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors sm:h-12 sm:w-12 ${
                  isActive
                    ? "bg-accent text-navy-900"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Icon size={20} strokeWidth={1.75} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
