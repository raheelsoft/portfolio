/**
 * Drawn product screens. They are illustrations of the kind of system each
 * project is, not captures of client software, and carry no real data.
 */
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Bell, Check, Gift, Home, ScanFace, Search, User } from "lucide-react";
import { ReactNode } from "react";

const forever = (duration: number, delay = 0) => ({ repeat: Infinity, duration, delay, ease: "easeInOut" as const });

function Pill({ tone, children }: { tone: "green" | "amber" | "blue"; children: ReactNode }) {
  const tones = { green: "bg-emerald-100 text-emerald-800", amber: "bg-amber-100 text-amber-800", blue: "bg-blue-100 text-blue-800" };
  return <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", tones[tone])}>{children}</span>;
}

function Browser({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="screen w-[520px] overflow-hidden rounded-xl bg-background text-left shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/10">
      <div className="flex items-center gap-1.5 border-b border-hairline bg-muted px-3 py-2">
        {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-input" />)}
        <span className="ml-3 rounded bg-background px-3 py-0.5 text-[10px] text-muted-foreground">{url}</span>
      </div>
      <div className="h-[300px]">{children}</div>
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="screen w-[184px] rounded-[2rem] bg-[#0d1526] p-[6px] shadow-[0_30px_50px_-16px_rgb(0_0_0/0.55)]">
      <div className="relative h-[344px] overflow-hidden rounded-[1.65rem] bg-background text-left">
        <span className="absolute left-1/2 top-1.5 h-4 w-14 -translate-x-1/2 rounded-full bg-[#0d1526]" />
        {children}
      </div>
    </div>
  );
}

function Shell({ title, action, children }: { title: string; action: string; children: ReactNode }) {
  return (
    <div className="grid h-full grid-cols-[112px_1fr]">
      <div className="space-y-1 bg-[#122443] p-3 text-[11px] text-white/70">
        <span className="mb-3 block h-5 w-5 rounded bg-[#f7a62f]" />
        {["Overview", title, "Customers", "Reports", "Settings"].map((item, i) => (
          <p key={item} className={cn("truncate rounded px-2 py-1.5", i === 1 && "bg-white/15 font-semibold text-white")}>{item}</p>
        ))}
      </div>
      <div className="min-w-0 p-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-base font-semibold">{title}</p>
          <span className="rounded bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">{action}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Table({ rows }: { rows: [string, string, "green" | "amber" | "blue"][] }) {
  return (
    <ul className="mt-3 divide-y divide-hairline rounded-lg border border-hairline text-[11px]">
      {rows.map(([name, state, tone], i) => (
        <motion.li key={name} className="flex items-center justify-between px-3 py-2" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.12 }}>
          <span className="truncate">{name}</span>
          <Pill tone={tone}>{state}</Pill>
        </motion.li>
      ))}
    </ul>
  );
}

export function DashboardScreen() {
  const bars = [42, 58, 47, 70, 64, 82, 75, 92, 86, 97];
  return (
    <Browser url="admin / transactions">
      <Shell title="Transactions" action="Export">
        <div className="mt-3 flex h-24 items-end gap-1.5 rounded-lg border border-hairline p-2">
          {bars.map((h, i) => (
            <motion.span key={i} className={cn("flex-1 rounded-sm", i > 6 ? "bg-[#f7a62f]" : "bg-[#27467a]")} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.05, duration: 0.6 }} />
          ))}
        </div>
        <Table rows={[["Gift card purchase", "Paid", "green"], ["Redemption request", "Queued", "amber"], ["Wallet top-up", "Paid", "green"], ["New recipient", "Verified", "blue"]]} />
      </Shell>
    </Browser>
  );
}

export function ProcurementScreen() {
  return (
    <Browser url="procurement / requests">
      <Shell title="Requests" action="New request">
        <Table rows={[["Lab consumables", "Approved", "green"], ["Workshop spare parts", "Bidding", "blue"], ["Office laptops", "Waiting", "amber"], ["Maintenance contract", "Approved", "green"], ["Network hardware", "Bidding", "blue"], ["Furniture order", "Waiting", "amber"]]} />
      </Shell>
    </Browser>
  );
}

export function BoardScreen() {
  const columns: [string, string[]][] = [
    ["New lead", ["2-bed apartment", "Office space", "Villa enquiry"]],
    ["Viewing", ["Studio, marina", "Townhouse"]],
    ["Offer", ["3-bed, garden", "Retail unit"]],
  ];
  return (
    <Browser url="crm / pipeline">
      <Shell title="Pipeline" action="Add lead">
        <div className="mt-3 grid grid-cols-3 gap-2">
          {columns.map(([name, cards], c) => (
            <div key={name} className="space-y-2 rounded-lg bg-muted p-2">
              <p className="text-[11px] font-semibold">{name}</p>
              {cards.map((card, i) => (
                <motion.div key={card} className="rounded-md border border-hairline bg-background p-2 text-[10px] shadow-sm" animate={c === 0 && i === 0 ? { x: [0, 0, 118, 118, 0], opacity: [1, 1, 1, 0, 0] } : undefined} transition={forever(5)}>
                  <span className="mb-1 block h-1 w-6 rounded-full" style={{ background: ["#f7a62f", "#27467a", "#1f9d6b"][c] }} />
                  {card}
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </Shell>
    </Browser>
  );
}

export function PipelineScreen() {
  const lines = ["Ticket picked up", "Plan written and checked", "Code built by its own agent", "Pull request reviewed", "Merged and released"];
  return (
    <Browser url="delivery / board">
      <Shell title="Tickets" action="Run">
        <ul className="mt-3 space-y-2 text-[12px]">
          {lines.map((line, i) => (
            <motion.li key={line} className="flex items-center gap-3 rounded-lg border border-hairline px-3 py-2" animate={{ opacity: [0.35, 1, 1, 0.35] }} transition={{ repeat: Infinity, duration: 6, times: [0, 0.1, 0.85, 1], delay: i * 0.6 }}>
              <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-600 text-white"><Check className="h-3 w-3" /></span>
              {line}
            </motion.li>
          ))}
        </ul>
      </Shell>
    </Browser>
  );
}

export function GiftScreen() {
  return (
    <Phone>
      <div className="flex h-full flex-col px-3 pb-2 pt-8">
        <div className="flex items-center justify-between"><p className="font-display text-base font-semibold">Send a gift</p><Bell className="h-3.5 w-3.5" /></div>
        <motion.div className="mt-2 rounded-xl bg-[#122443] p-3 text-white" animate={{ y: [0, -4, 0] }} transition={forever(4)}>
          <Gift className="h-7 w-7 text-[#f7a62f]" />
          <p className="mt-4 text-sm font-semibold">Happy birthday</p>
          <p className="text-[10px] text-white/70">Video message attached</p>
        </motion.div>
        <div className="mt-2 flex justify-between gap-0.5 [&>span]:whitespace-nowrap [&>span]:px-1 [&>span]:text-[9px]"><Pill tone="amber">Birthday</Pill><Pill tone="blue">Thank you</Pill><Pill tone="green">New Year</Pill></div>
        <motion.p className="mt-2 flex items-center gap-1.5 rounded-lg bg-emerald-100 px-2 py-1.5 text-[10px] font-semibold text-emerald-800" animate={{ opacity: [0, 1, 1, 0], y: [6, 0, 0, -3] }} transition={forever(4, 1)}>
          <Check className="h-3 w-3" /> Gift delivered
        </motion.p>
        <p className="mt-auto rounded-lg bg-[#f7a62f] py-2 text-center text-xs font-semibold text-[#101c33]">Send now</p>
        <div className="mt-2 flex justify-around text-muted-foreground"><Home className="h-4 w-4" /><Search className="h-4 w-4" /><User className="h-4 w-4" /></div>
      </div>
    </Phone>
  );
}

export function CheckInScreen() {
  return (
    <Phone>
      <div className="flex h-full flex-col items-center gap-3 px-3 pb-4 pt-9 text-center">
        <p className="font-display text-base font-semibold">Check in</p>
        <div className="relative grid h-32 w-32 place-items-center overflow-hidden rounded-2xl bg-muted">
          <ScanFace className="h-20 w-20 text-primary" />
          <motion.span className="absolute inset-x-3 h-0.5 bg-[#f7a62f]" animate={{ top: ["14%", "86%", "14%"] }} transition={forever(2.6)} />
        </div>
        <Pill tone="green">Inside the geofence</Pill>
        <ul className="w-full divide-y divide-hairline text-left text-[10px]">
          {["Morning shift", "Workshop floor", "QR backup ready"].map((r) => <li key={r} className="py-1.5">{r}</li>)}
        </ul>
        <p className="mt-auto w-full rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground">Confirm</p>
      </div>
    </Phone>
  );
}

/** A browser window with a phone overlapping its corner. */
export function Devices({ main, phone }: { main: () => JSX.Element; phone?: () => JSX.Element }) {
  const Main = main;
  const PhoneScreen = phone;
  return (
    <div className="relative h-[390px] w-[600px]">
      <div className={cn("absolute top-0", PhoneScreen ? "right-0" : "left-10 top-6")}><Main /></div>
      {PhoneScreen && <div className="absolute bottom-0 left-0"><PhoneScreen /></div>}
    </div>
  );
}

/** Scales the fixed-size device drawing to whatever width it is given. */
export const devicesBox = "h-[215px] w-full [&>div]:origin-top-left [&>div]:scale-[0.55] sm:h-[312px] sm:w-[480px] sm:[&>div]:scale-[0.8] xl:h-[390px] xl:w-[600px] xl:[&>div]:scale-100";

export const featuredScreens: Record<string, { main: () => JSX.Element; phone?: () => JSX.Element }> = {
  "digital-gifting": { main: DashboardScreen, phone: GiftScreen },
  "real-estate-crm": { main: BoardScreen },
  "hospital-operations": { main: ProcurementScreen, phone: CheckInScreen },
  "ticket-to-release": { main: PipelineScreen },
};
