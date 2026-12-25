/**
 * Drawn product screens. They are illustrations of the kind of system each
 * project is, not captures of client software, and carry no real data.
 */
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Gift, Play, ScanFace } from "lucide-react";
import { ReactNode } from "react";

const loop = (delay = 0, duration = 3) => ({ repeat: Infinity, delay, duration, ease: "easeInOut" as const });

function Bar({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-2 rounded-full bg-muted-foreground/25", className)} style={{ width: w }} />;
}

function Window({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-hairline bg-surface text-left shadow-2xl shadow-black/30", className)}>
      <div className="flex items-center gap-1.5 border-b border-hairline px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6a5e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd44]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2ac85a]" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">{title}</span>
      </div>
      {children}
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="h-[380px] w-[190px] rounded-[2.2rem] border border-hairline bg-surface p-2 shadow-2xl shadow-black/40">
      <div className="relative h-full overflow-hidden rounded-[1.7rem] bg-background">
        <span className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

export function GiftScreen() {
  return (
    <Phone>
      <div className="flex h-full flex-col gap-3 px-4 pb-4 pt-10">
        <p className="font-display text-lg font-bold">Send a gift</p>
        <motion.div
          className="relative grid h-32 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#ff5c8a] to-[#ff9a5c] text-white"
          animate={{ rotate: [-2, 2, -2], y: [0, -4, 0] }}
          transition={loop(0, 4)}
        >
          <Gift className="h-12 w-12" />
          <motion.span className="absolute inset-y-0 w-10 -skew-x-12 bg-white/30" animate={{ left: ["-30%", "130%"] }} transition={{ repeat: Infinity, duration: 1.4, repeatDelay: 2 }} />
        </motion.div>
        <Bar w="80%" /> <Bar w="55%" />
        <div className="mt-auto space-y-2">
          <motion.p className="flex items-center gap-2 rounded-xl bg-success/15 px-3 py-2 text-xs font-medium text-success" animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -4] }} transition={loop(1, 4)}>
            <Check className="h-3.5 w-3.5" /> Gift delivered
          </motion.p>
          <p className="rounded-full bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground">Send now</p>
        </div>
      </div>
    </Phone>
  );
}

export function CheckInScreen() {
  return (
    <Phone>
      <div className="flex h-full flex-col items-center gap-4 px-4 pb-5 pt-10 text-center">
        <p className="font-display text-lg font-bold">Check in</p>
        <div className="relative grid h-36 w-36 place-items-center overflow-hidden rounded-3xl border-2 border-dashed border-primary/60">
          <ScanFace className="h-20 w-20 text-primary" />
          <motion.span className="absolute inset-x-3 h-0.5 bg-signal shadow-[0_0_14px_2px_hsl(var(--signal))]" animate={{ top: ["12%", "88%", "12%"] }} transition={loop(0, 2.6)} />
        </div>
        <p className="flex items-center gap-2 rounded-full bg-success/15 px-3 py-1.5 text-xs font-medium text-success"><Check className="h-3.5 w-3.5" /> Inside the geofence</p>
        <div className="mt-auto w-full space-y-2"><Bar w="100%" /><Bar w="70%" /></div>
      </div>
    </Phone>
  );
}

export function BoardScreen() {
  const columns = [["New", 3], ["Viewing", 2], ["Closing", 2]] as const;
  return (
    <Window title="Lead pipeline" className="w-[430px]">
      <div className="grid grid-cols-3 gap-3 p-4">
        {columns.map(([name, count], c) => (
          <div key={name} className="space-y-2">
            <p className="text-xs font-semibold">{name}</p>
            {Array.from({ length: count }).map((_, i) => (
              <motion.div key={i} className="space-y-2 rounded-xl border border-hairline bg-background p-3" animate={c === 0 && i === 0 ? { x: [0, 135, 135, 0], opacity: [1, 1, 0, 0] } : undefined} transition={loop(0.5, 4)}>
                <span className="block h-1.5 w-8 rounded-full" style={{ background: `hsl(${168 + c * 45} 70% 55%)` }} />
                <Bar w="85%" /> <Bar w="50%" />
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </Window>
  );
}

export function TerminalScreen() {
  const lines = ["Ticket picked up", "Plan written and checked", "Code built in its own agent", "Review passed", "Merged and released"];
  return (
    <Window title="pipeline" className="w-[430px]">
      <ul className="space-y-3 p-5 font-mono text-[13px]">
        {lines.map((line, i) => (
          <motion.li key={line} className="flex items-center gap-3" initial={{ opacity: 0.2 }} animate={{ opacity: [0.2, 1, 1, 0.2] }} transition={{ repeat: Infinity, duration: 6, times: [0, 0.1, 0.85, 1], delay: i * 0.6 }}>
            <Check className="h-4 w-4 shrink-0 text-success" />
            {line}
          </motion.li>
        ))}
        <li className="flex items-center gap-2 text-muted-foreground"><Play className="h-3 w-3" /> <motion.span className="h-4 w-2 bg-signal" animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.9 }} /></li>
      </ul>
    </Window>
  );
}

export function DashboardScreen() {
  const bars = [38, 56, 44, 70, 62, 84, 74, 96];
  return (
    <Window title="Admin dashboard" className="w-[560px]">
      <div className="grid grid-cols-[110px_1fr]">
        <div className="space-y-4 border-r border-hairline p-4">
          <span className="block h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-signal" />
          {["90%", "65%", "80%", "55%", "70%"].map((w, i) => <Bar key={i} w={w} />)}
        </div>
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-3 gap-3">
            {["Orders", "Payments", "Queue"].map((t) => (
              <div key={t} className="space-y-2 rounded-xl border border-hairline bg-background p-3">
                <p className="text-[11px] font-medium text-muted-foreground">{t}</p>
                <Bar w="60%" className="h-3 bg-foreground/70" />
              </div>
            ))}
          </div>
          <div className="flex h-36 items-end gap-2 rounded-xl border border-hairline bg-background p-3">
            {bars.map((h, i) => (
              <motion.span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-primary/40 to-primary" animate={{ height: [`${h * 0.6}%`, `${h}%`, `${h * 0.6}%`] }} transition={loop(i * 0.18, 4)} />
            ))}
          </div>
          <div className="space-y-2 pt-1"><Bar w="100%" /><Bar w="76%" /></div>
        </div>
      </div>
    </Window>
  );
}

export const featuredScreens: Record<string, () => JSX.Element> = {
  "digital-gifting": GiftScreen,
  "real-estate-crm": BoardScreen,
  "hospital-operations": CheckInScreen,
  "ticket-to-release": TerminalScreen,
};
