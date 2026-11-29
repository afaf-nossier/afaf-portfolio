import { GraduationCap, Award, Laptop, MapPin } from "lucide-react";
import { profile, highlights } from "@/data/profile";

const highlightIcons = [GraduationCap, Award, Laptop];

export default function About() {
  return (
    <section id="about" className="section">
      <p className="section-kicker">About me</p>
      <h2 className="section-title">Building clean, usable and intelligent interfaces</h2>

      <p className="mt-6 max-w-3xl text-lg leading-relaxed">{profile.summary}</p>
      <p className="mt-4 flex items-center gap-2 text-sm">
        <MapPin size={16} className="text-accent" />
        {profile.location}
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {highlights.map((item, index) => {
          const Icon = highlightIcons[index];
          return (
            <div key={item.title} className="card">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm font-medium text-accent">{item.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
