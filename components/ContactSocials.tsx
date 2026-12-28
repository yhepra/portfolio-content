import { Mail, Linkedin, Github } from "lucide-react";

const links = [
  { icon: Mail, label: "yhepra@gmail.com", href: "mailto:yhepra@gmail.com" },
  { icon: Linkedin, label: "linkedin.com/in/yhepra", href: "https://linkedin.com/in/yhepra" },
  { icon: Github, label: "github.com/yhepra", href: "https://github.com/yhepra" },
];

export default function ContactSocials() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {links.map(({ icon: Icon, label, href }) => (
        <li key={href}>
          <a
            href={href}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="flex items-center gap-4 py-5 text-lg font-semibold break-all hover:text-accent sm:text-xl"
          >
            <Icon aria-hidden className="size-6 shrink-0" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
