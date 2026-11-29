import Image from "next/image";
import { Download, MessageCircle, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const socials = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

export default function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-24">
      <div className="grid w-full items-center gap-12 md:grid-cols-2">
        {/* Text */}
        <div className="order-2 md:order-1">
          <p className="mb-3 text-lg text-slate-400">Hello, I&apos;m</p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <h2 className="mt-4 text-xl font-medium text-accent sm:text-2xl">{profile.role}</h2>
          <p className="mt-6 max-w-lg leading-relaxed">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href={profile.cv} download className="btn-primary">
              <Download size={18} />
              Download CV
            </a>
            <a href="#contact" className="btn-outline">
              <MessageCircle size={18} />
              Let&apos;s Talk
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-accent hover:text-accent"
              >
                <Icon size={20} strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        {/* Arched image */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="relative w-64 sm:w-72 lg:w-80">
            <div className="absolute inset-0 rounded-t-full bg-accent/20 blur-3xl" aria-hidden="true" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-accent/30 shadow-glow">
              <Image
                src="/hero-workspace.jpg"
                alt="Laptop showing code in a dimly lit workspace"
                fill
                priority
                sizes="(min-width: 1024px) 320px, 288px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
