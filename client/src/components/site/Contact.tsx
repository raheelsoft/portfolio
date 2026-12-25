import { Calendar } from "@/components/ui/calendar";
import { profile, socials } from "@/data/portfolio";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/api";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { FormEvent, ReactNode, useRef, useState } from "react";
import { Section } from "./Reveal";

interface Slot { start: string; end: string }

const input = "mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-[15px] focus-visible:border-primary";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm font-medium">{label}{children}</label>;
}

function Identity() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Name"><input name="name" required autoComplete="name" className={input} /></Field>
      <Field label="Email"><input name="email" type="email" required autoComplete="email" className={input} /></Field>
    </div>
  );
}

function Submit({ busy, label, busyLabel, disabled }: { busy: boolean; label: string; busyLabel: string; disabled?: boolean }) {
  return (
    <button type="submit" disabled={busy || disabled} className="btn-primary">
      {busy && <Loader2 className="h-4 w-4 animate-spin" />}
      {busy ? busyLabel : label}
    </button>
  );
}

function MessageForm() {
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      await apiRequest({ method: "POST", url: "/api/contact", data: Object.fromEntries(new FormData(form)) });
      form.reset();
      toast({ title: "Message sent", description: "I will reply by email." });
    } catch {
      toast({ title: "Message not sent", description: `Please email ${profile.email} instead.`, variant: "destructive" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={send} className="space-y-4">
      <Identity />
      <Field label="Subject"><input name="subject" required className={input} /></Field>
      <Field label="Message"><textarea name="message" required rows={6} className={cn(input, "resize-y")} /></Field>
      <Submit busy={busy} label="Send message" busyLabel="Sending" />
    </form>
  );
}

function BookingForm() {
  const [date, setDate] = useState<Date>();
  const [slots, setSlots] = useState<Slot[]>([]);
  const [slot, setSlot] = useState<Slot>();
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");
  const [busy, setBusy] = useState(false);
  const latest = useRef("");
  const { toast } = useToast();

  async function pick(next: Date | undefined) {
    setDate(next);
    setSlot(undefined);
    setSlots([]);
    if (!next) return;
    const key = format(next, "yyyy-MM-dd");
    latest.current = key;
    setState("loading");
    try {
      const res = await apiRequest({ method: "GET", url: `/api/calendar/availability?date=${key}` });
      const data = await res.json();
      if (latest.current !== key) return;
      setSlots(data.availableSlots ?? []);
      setState("idle");
    } catch {
      if (latest.current === key) setState("failed");
    }
  }

  async function book(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) return;
    const form = e.currentTarget;
    setBusy(true);
    try {
      await apiRequest({
        method: "POST",
        url: "/api/calendar/book",
        data: { ...Object.fromEntries(new FormData(form)), startTime: slot.start, endTime: slot.end },
      });
      form.reset();
      pick(undefined);
      toast({ title: "Call booked", description: "Check your email for the invite." });
    } catch {
      toast({ title: "Call not booked", description: `Please email ${profile.email} instead.`, variant: "destructive" });
    } finally {
      setBusy(false);
    }
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <form onSubmit={book} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
        <Calendar mode="single" selected={date} onSelect={pick} disabled={(d) => d < today} className="justify-self-center rounded-lg border border-hairline" />
        <div aria-live="polite">
          <p className="mb-2 text-sm font-medium">{date ? format(date, "EEEE d MMMM") : "Pick a day to see open times"}</p>
          {state === "loading" && <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading times</p>}
          {state === "failed" && <p className="text-sm text-muted-foreground">The calendar is not reachable. Send a message or email {profile.email}.</p>}
          {state === "idle" && date && slots.length === 0 && <p className="text-sm text-muted-foreground">No open times that day. Try another one.</p>}
          {state === "idle" && slots.length > 0 && (
            <>
              <div className="grid max-h-56 grid-cols-2 gap-2 overflow-y-auto p-1">
                {slots.map((s) => (
                  <button type="button" key={s.start} aria-pressed={slot?.start === s.start} onClick={() => setSlot(s)} className={cn("rounded-lg border px-2 py-2 text-sm tabular-nums", slot?.start === s.start ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary")}>
                    {format(new Date(s.start), "h:mm a")}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Times are in your time zone.</p>
            </>
          )}
        </div>
      </div>
      <Identity />
      <Field label="Subject"><input name="subject" required className={input} /></Field>
      <Field label="Notes (optional)"><textarea name="description" rows={3} className={cn(input, "resize-y")} /></Field>
      <Submit busy={busy} disabled={!slot} label="Book the call" busyLabel="Booking" />
    </form>
  );
}

export default function Contact() {
  const [tab, setTab] = useState<"book" | "message">("book");
  return (
    <Section id="contact" title="Talk to me" lede="Hiring, or have a system to build? Book a call or send a message.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.8fr]">
        <dl className="space-y-5">
          <div><dt className="text-muted-foreground">Email</dt><dd><a className="text-link break-all" href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
          <div><dt className="text-muted-foreground">WhatsApp</dt><dd><a className="text-link" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer">{profile.phone}</a></dd></div>
          <div><dt className="text-muted-foreground">LinkedIn</dt><dd><a className="text-link" href={socials[1].href} target="_blank" rel="noopener noreferrer">{profile.name}</a></dd></div>
          <div><dt className="text-muted-foreground">Based in</dt><dd>{profile.location}</dd></div>
        </dl>
        <div className="panel p-5 sm:p-7">
          <div role="tablist" aria-label="Contact method" className="mb-6 inline-flex gap-1 rounded-full border border-hairline p-1">
            {([["book", "Book a call"], ["message", "Send a message"]] as const).map(([id, label]) => (
              <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cn("relative rounded-full px-4 py-2 text-sm font-medium", tab === id ? "text-primary-foreground" : "text-muted-foreground")}>
                {tab === id && <motion.span layoutId="contact-tab" className="absolute inset-0 rounded-full bg-primary" />}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
          <div role="tabpanel">{tab === "book" ? <BookingForm /> : <MessageForm />}</div>
        </div>
      </div>
    </Section>
  );
}
