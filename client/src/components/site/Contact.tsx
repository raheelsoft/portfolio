import { Calendar } from "@/components/ui/calendar";
import { profile, socials } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { openWhatsapp, whatsappLink } from "@/lib/whatsapp";
import { addMinutes, format } from "date-fns";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";
import { Section } from "./Reveal";

const input = "mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-[15px] focus-visible:border-primary";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm font-medium">{label}{children}</label>;
}

/** Half-hour starts from 08:00 to 16:30 UTC: the European day and the US morning. */
function slotsFor(day: Date) {
  const first = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), 8);
  return Array.from({ length: 18 }, (_, i) => addMinutes(new Date(first), i * 30)).filter((s) => s > new Date());
}

const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

function Send({ label, disabled }: { label: string; disabled?: boolean }) {
  return (
    <div>
      <button type="submit" disabled={disabled} className="btn bg-[#1fa855] text-white hover:opacity-90">
        <MessageCircle className="h-4 w-4" /> {label}
      </button>
      <p className="mt-2 text-xs text-muted-foreground">Opens WhatsApp with your message ready. Nothing is sent until you press send there.</p>
    </div>
  );
}

const values = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
};

function MessageForm() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    const v = values(e);
    openWhatsapp(`Hi ${profile.name.split(" ")[0]}, I am ${v.name}.\n\n${v.subject}\n${v.message}`);
  };
  return (
    <form onSubmit={send} className="space-y-4">
      <Field label="Your name"><input name="name" required autoComplete="name" className={input} /></Field>
      <Field label="Subject"><input name="subject" required className={input} /></Field>
      <Field label="Message"><textarea name="message" required rows={6} className={cn(input, "resize-y")} /></Field>
      <Send label="Send on WhatsApp" />
    </form>
  );
}

function BookingForm() {
  const [date, setDate] = useState<Date>();
  const [slot, setSlot] = useState<Date>();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const slots = date ? slotsFor(date) : [];

  const book = (e: FormEvent<HTMLFormElement>) => {
    const v = values(e);
    if (!slot) return;
    openWhatsapp(
      `Hi ${profile.name.split(" ")[0]}, I am ${v.name} and I would like to book a call.\n\nWhen: ${format(slot, "EEEE d MMMM yyyy, h:mm a")} (${zone})\nAbout: ${v.subject}`,
    );
  };

  return (
    <form onSubmit={book} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(d) => { setDate(d); setSlot(undefined); }}
          disabled={(d) => d < today || d.getDay() === 0 || d.getDay() === 6}
          className="justify-self-center rounded-lg border border-hairline"
        />
        <div aria-live="polite">
          <p className="mb-2 text-sm font-medium">{date ? format(date, "EEEE d MMMM") : "Pick a weekday to see times"}</p>
          {date && slots.length === 0 && <p className="text-sm text-muted-foreground">No times left that day. Try another one.</p>}
          {slots.length > 0 && (
            <>
              <div className="grid max-h-56 grid-cols-2 gap-2 overflow-y-auto p-1">
                {slots.map((s) => (
                  <button type="button" key={s.getTime()} aria-pressed={slot?.getTime() === s.getTime()} onClick={() => setSlot(s)} className={cn("rounded-lg border px-2 py-2 text-sm tabular-nums", slot?.getTime() === s.getTime() ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary")}>
                    {format(s, "h:mm a")}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Times are in your time zone. I confirm the slot on WhatsApp.</p>
            </>
          )}
        </div>
      </div>
      <Field label="Your name"><input name="name" required autoComplete="name" className={input} /></Field>
      <Field label="What should we talk about?"><input name="subject" required className={input} /></Field>
      <Send label="Request this time" disabled={!slot} />
    </form>
  );
}

export default function Contact() {
  const [tab, setTab] = useState<"book" | "message">("book");
  return (
    <>
      <Section id="contact" title="Book a call or send a message" lede="Both go straight to my WhatsApp.">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[1fr_1.8fr]">
          <dl className="space-y-5">
            <div><dt className="text-muted-foreground">WhatsApp</dt><dd><a className="text-link" href={whatsappLink("Hi Raheel, ")} target="_blank" rel="noopener noreferrer">{profile.phone}</a></dd></div>
            <div><dt className="text-muted-foreground">Email</dt><dd><a className="text-link break-all" href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            <div><dt className="text-muted-foreground">LinkedIn</dt><dd><a className="text-link" href={socials[1].href} target="_blank" rel="noopener noreferrer">{profile.name}</a></dd></div>
            <div><dt className="text-muted-foreground">Based in</dt><dd>{profile.location}</dd></div>
          </dl>
          <div className="panel min-w-0 p-3 sm:p-7">
            <div role="tablist" aria-label="Contact method" className="mb-6 inline-flex gap-1 rounded-md border border-hairline p-1">
              {([["book", "Book a call"], ["message", "Send a message"]] as const).map(([id, label]) => (
                <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cn("relative rounded-md px-4 py-2 text-sm font-medium", tab === id ? "text-primary-foreground" : "text-muted-foreground")}>
                  {tab === id && <motion.span layoutId="contact-tab" className="absolute inset-0 rounded-md bg-primary" />}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
            <div role="tabpanel">{tab === "book" ? <BookingForm /> : <MessageForm />}</div>
          </div>
        </div>
      </Section>
    </>
  );
}

/** The closing banner above the footer. */
export function Closing() {
  return (
    <section aria-label="Start a conversation" className="ink py-20 sm:py-28">
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl">
          Let's build yours next.
        </motion.h2>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">The quickest start is a short call about what you are hiring for or building.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn-accent">Book a call</a>
          <a href={whatsappLink("Hi Raheel, ")} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <MessageCircle className="h-4 w-4" /> Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/** Always within reach, bottom right. */
export function WhatsappButton() {
  return (
    <a href={whatsappLink("Hi Raheel, ")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="group fixed bottom-5 right-5 z-30 flex h-14 items-center gap-2 rounded-full bg-[#25c35e] px-4 font-semibold text-[#06210f] shadow-lg transition-transform hover:scale-105">
      <MessageCircle className="h-6 w-6" />
      <span className="hidden group-hover:inline group-focus-visible:inline">Chat on WhatsApp</span>
    </a>
  );
}
