import { profile, socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface py-10">
      <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="text-muted-foreground">{profile.name}, {profile.title}. {new Date().getFullYear()}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {[["work", "Work"], ["experience", "Experience"], ["contact", "Contact"]].map(([id, label]) => (
            <a key={id} href={`/#${id}`} className="text-link">{label}</a>
          ))}
          {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-link">{s.label}</a>)}
          <button className="text-link" onClick={() => window.scrollTo({ top: 0 })}>Back to top</button>
        </nav>
      </div>
    </footer>
  );
}
