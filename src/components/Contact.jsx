// "use client";

// import { useState } from "react";
// import { Mail, Phone, Linkedin, Send, MapPin } from "lucide-react";
// import { profile } from "@/data/profile";

// const contactLinks = [
//   { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
//   { label: "WhatsApp", value: profile.phone, href: profile.whatsapp, Icon: Phone },
//   { label: "LinkedIn", value: "afaf-nossier", href: profile.linkedin, Icon: Linkedin },
//   { label: "Location", value: "Cairo, Egypt", subValue: "Open to remote work", href: null, Icon: MapPin },
// ];

// export default function Contact() {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   // No backend yet: the form opens the visitor's email app with the message filled in.
//   // To use a service like Formspree or EmailJS later, replace this function.
//   function handleSubmit(e) {
//     e.preventDefault();
//     const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
//     const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
//     window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
//   }

//   const inputClass =
//     "w-full rounded-xl border border-white/10 bg-navy-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none";

//   return (
//     <section id="contact" className="section pb-40">
//       <p className="section-kicker">Contact</p>
//       <h2 className="section-title">Let&apos;s work together</h2>
//       <p className="mt-4 max-w-xl">
//         Have a project in mind or want to say hi? Send me a message and I&apos;ll get back to you soon.
//       </p>

//       <div className="mt-10 grid gap-8 md:grid-cols-2">
//         <div className="space-y-4">
//           {contactLinks.map(({ label, value, subValue, href, Icon }) => {
//             const content = (
//               <>
//                 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
//                   <Icon size={20} strokeWidth={1.75} />
//                 </span>
//                 <span>
//                   <span className="block text-xs uppercase tracking-wider text-slate-500">{label}</span>
//                   <span className="block text-white">{value}</span>
//                   {subValue && (
//                     <span className="mt-0.5 block text-xs text-accent">{subValue}</span>
//                   )}
//                 </span>
//               </>
//             );

//             return href ? (
//               <a
//                 key={label}
//                 href={href}
//                 target={href.startsWith("http") ? "_blank" : undefined}
//                 rel={href.startsWith("http") ? "noreferrer" : undefined}
//                 className="card flex items-center gap-4 transition hover:border-accent/40"
//               >
//                 {content}
//               </a>
//             ) : (
//               <div key={label} className="card flex items-center gap-4">
//                 {content}
//               </div>
//             );
//           })}
//         </div>

//         <form onSubmit={handleSubmit} className="card space-y-4">
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             placeholder="Your name"
//             required
//             className={inputClass}
//           />
//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Your email"
//             required
//             className={inputClass}
//           />
//           <textarea
//             name="message"
//             value={form.message}
//             onChange={handleChange}
//             placeholder="Your message"
//             rows={5}
//             required
//             className={inputClass}
//           />
//           <button type="submit" className="btn-primary">
//             <Send size={16} />
//             Send Message
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState } from "react";
import { Mail, Phone, Linkedin, Send, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "WhatsApp", value: profile.phone, href: profile.whatsapp, Icon: Phone },
  { label: "LinkedIn", value: "afaf-nossier", href: profile.linkedin, Icon: Linkedin },
  { label: "Location", value: "Cairo, Egypt", subValue: "Open to remote work", href: null, Icon: MapPin },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-navy-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-accent focus:outline-none";

  return (
    <section id="contact" className="section pb-40">
      <p className="section-kicker">Contact</p>
      <h2 className="section-title">Let&apos;s work together</h2>
      <p className="mt-4 max-w-xl">
        Have a project in mind or want to say hi? Send me a message and I&apos;ll get back to you soon.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          {contactLinks.map(({ label, value, subValue, href, Icon }) => {
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-slate-500">{label}</span>
                  <span className="block text-white">{value}</span>
                  {subValue && (
                    <span className="mt-0.5 block text-xs text-accent">{subValue}</span>
                  )}
                </span>
              </>
            );

            return href ? (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="card flex items-center gap-4 transition hover:border-accent/40"
              >
                {content}
              </a>
            ) : (
              <div key={label} className="card flex items-center gap-4">
                {content}
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className={inputClass}
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your email"
            required
            className={inputClass}
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your message"
            rows={5}
            required
            className={inputClass}
          />
          <button type="submit" className="btn-primary">
            <Send size={16} />
            Send Message
          </button>

          {submitted && (
            <p className="text-xs leading-relaxed text-accent">
              A new Gmail tab has opened with your message ready for {profile.email}. Please click{" "}
              <strong className="font-semibold text-white">Send</strong> in Gmail to complete sending it.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}