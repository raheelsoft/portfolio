import { comparison, engagements } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { openWhatsapp } from "@/lib/whatsapp";
import { Check, Minus } from "lucide-react";
import { useState } from "react";

type Plan = (typeof engagements)[number];

function Value({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <span className="text-sm font-medium">{value}</span>;
  return value ? (
    <><Check aria-hidden className="inline h-5 w-5 text-success" /><span className="sr-only">Included</span></>
  ) : (
    <><Minus aria-hidden className="inline h-5 w-5 text-muted-foreground/50" /><span className="sr-only">Not included</span></>
  );
}

function Heading({ plan }: { plan: Plan }) {
  return (
    <>
      {plan.highlight && <span className="mb-2 inline-block rounded bg-signal px-2 py-0.5 text-xs font-semibold text-[#101c33]">Looking to hire</span>}
      <span className="block font-display text-xl font-semibold">{plan.title}</span>
      <span className="mt-3 block font-display text-3xl font-semibold">{plan.price}</span>
      <span className="block text-sm font-normal text-muted-foreground">{plan.unit}</span>
      <span className="mt-3 block text-sm font-normal text-muted-foreground">{plan.text}</span>
    </>
  );
}

function Action({ plan }: { plan: Plan }) {
  return (
    <button onClick={() => openWhatsapp(`Hi Raheel, I would like to talk about: ${plan.title}.`)} className={cn("w-full !px-3", plan.highlight ? "btn-accent" : "btn-outline")}>
      {plan.cta}
    </button>
  );
}

/** Side by side on wide screens; one full column per card on narrow ones. */
export default function Pricing() {
  const [over, setOver] = useState<Plan["id"]>();
  // Marks every cell of a plan's column while the pointer is in it.
  const column = (id: Plan["id"]) => ({ onMouseEnter: () => setOver(id), "data-over": over === id || undefined });

  return (
    <>
      <table onMouseLeave={() => setOver(undefined)} className="hidden w-full table-fixed border-separate border-spacing-0 lg:table">
        <caption className="sr-only">Ways to work together, compared</caption>
        <thead>
          <tr className="align-top">
            <td className="w-[22%]" />
            {engagements.map((p) => (
              <th key={p.id} scope="col" {...column(p.id)} className={cn("border-x border-t p-5 text-left align-top transition-[background-color,box-shadow] data-[over]:bg-signal/15 data-[over]:shadow-[inset_0_4px_0_hsl(var(--signal))]", p.highlight ? "rounded-t-xl border-x-2 border-t-2 border-signal bg-muted" : "border-transparent")}>
                <Heading plan={p} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr key={row.label} className="group">
              <th scope="row" className="border-t border-hairline py-4 pr-4 text-left text-[15px] font-medium group-hover:bg-muted">{row.label}</th>
              {engagements.map((p) => (
                <td key={p.id} {...column(p.id)} className={cn("border-t border-hairline px-5 py-4 text-center transition-colors group-hover:bg-muted data-[over]:bg-signal/15", p.highlight && "border-x-2 border-x-signal bg-muted")}>
                  <Value value={row.values[p.id]} />
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td className="border-t border-hairline" />
            {engagements.map((p) => (
              <td key={p.id} {...column(p.id)} className={cn("border-t border-hairline p-5 transition-colors data-[over]:bg-signal/15", p.highlight && "rounded-b-xl border-x-2 border-b-2 border-signal bg-muted")}>
                <Action plan={p} />
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <ul className="grid gap-5 sm:grid-cols-2 lg:hidden">
        {engagements.map((p) => (
          <li key={p.id} className={cn("panel flex flex-col p-5 transition duration-200 hover:-translate-y-1 hover:border-signal hover:shadow-xl", p.highlight && "!border-2 !border-signal")}>
            <div><Heading plan={p} /></div>
            <dl className="my-5 text-[15px]">
              {comparison.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 border-t border-hairline py-2.5">
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="shrink-0 text-right"><Value value={row.values[p.id]} /></dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto"><Action plan={p} /></div>
          </li>
        ))}
      </ul>
    </>
  );
}
