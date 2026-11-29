import { navItems, profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pb-28 pt-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <ul className="flex flex-wrap justify-center gap-5">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="transition hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
