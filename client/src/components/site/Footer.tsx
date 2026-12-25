import { engagements, markets, profile, socials } from "@/data/portfolio";
import { whatsappLink } from "@/lib/whatsapp";
import { ReactNode } from "react";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold text-primary">{title}</h2>
      <ul className="mt-3 space-y-2 text-[15px] [&_a:hover]:text-primary">{children}</ul>
    </div>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-hairline bg-surface pt-14">
      <div className="container grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="chip inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-success" />{profile.availability}</p>
          <p className="mt-4 max-w-xs text-muted-foreground">{profile.title} in Lahore, building back ends, web and mobile apps and the cloud under them.</p>
          <p className="mt-4 text-sm text-muted-foreground">Working with teams in {markets.join(", ")}.</p>
        </div>
        <Column title="Navigate">
          {[["work", "Work"], ["services", "Services"], ["process", "Process"], ["about", "About"], ["experience", "Experience"], ["contact", "Contact"]].map(([id, label]) => <li key={id}><a href={`/#${id}`}>{label}</a></li>)}
          <li><a href="/work">Case studies</a></li>
        </Column>
        <Column title="Work together">
          {engagements.map((e) => <li key={e.title}><a href="/#services">{e.title}</a></li>)}
        </Column>
        <Column title="Contact">
          <li><a href={`mailto:${profile.email}`} className="break-all">{profile.email}</a></li>
          <li><a href={whatsappLink("Hi Raheel, ")} {...ext}>WhatsApp</a></li>
          <li><a href={profile.resumeUrl} {...ext}>Download CV</a></li>
          {socials.map((s) => <li key={s.label}><a href={s.href} {...ext}>{s.label}</a></li>)}
        </Column>
      </div>
      <div className="container mt-10 flex justify-between border-t border-hairline pt-5 text-sm text-muted-foreground">
        <p>{profile.name}, {new Date().getFullYear()}</p>
        <button className="text-link" onClick={() => window.scrollTo({ top: 0 })}>Back to top</button>
      </div>
      <p aria-hidden className="numeral mt-4 select-none whitespace-nowrap text-center font-display text-[15.5vw] font-extrabold leading-[0.95] tracking-tight opacity-40">
        {profile.name}
      </p>
    </footer>
  );
}
