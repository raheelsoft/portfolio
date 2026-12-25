import { profile } from "@/data/portfolio";
import { openWhatsapp } from "@/lib/whatsapp";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Download } from "lucide-react";
import { PointerEvent } from "react";

/** Photo card that tilts a little towards the pointer. */
export default function IdCard() {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(y, { stiffness: 150, damping: 18 });

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((0.5 - (e.clientY - box.top) / box.height) * 7);
    y.set(((e.clientX - box.left) / box.width - 0.5) * 7);
  };
  const rest = () => {
    x.set(0);
    y.set(0);
  };

  const rows = [["Company", profile.company], ["Based in", "Lahore, UTC+5"], ["Notice", profile.notice]];

  return (
    <div onPointerMove={tilt} onPointerLeave={rest} className="mx-auto w-full max-w-sm [perspective:900px]">
      <motion.div style={{ rotateX, rotateY }} className="panel overflow-hidden shadow-xl">
        <div className="relative">
          <img src={profile.photo} alt={profile.name} width={960} height={1200} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101c33] via-[#101c33]/80 to-transparent p-5 pt-16 text-white">
            <p className="font-display text-3xl font-semibold">{profile.name}</p>
            <p className="text-white/80">{profile.title}</p>
          </div>
        </div>
        <div className="p-5">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-success" />
            {profile.availability}
          </p>
          <dl className="mt-3 divide-y divide-hairline text-[15px]">
            {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>)}
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button onClick={() => openWhatsapp("Hi Raheel, I would like to talk about a role.")} className="btn-accent">Talk about a role</button>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-link !text-foreground"><Download className="mr-2 inline h-4 w-4" />CV</a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
