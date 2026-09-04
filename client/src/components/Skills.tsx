import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import useLoadIcons from "../hooks/useLoadIcons";
import { getIconComponent } from "../lib/utils";
import { SkillCategories } from "../types";

export default function Skills({ skills }: { skills: SkillCategories[] }) {
  const icons = useLoadIcons();
  const total = skills.reduce((sum, category) => sum + category.items.length, 0);

  return (
    <Section id="skills" tone="raised">
      <SectionHeading
        id="skills"
        eyebrow="Stack"
        title="Skills & technologies"
        lede={`${total} tools across ${skills.length} disciplines, chosen for building software that has to stay up.`}
      />

      <dl className="mt-4">
        {skills.map((category, index) => (
          <Reveal
            key={category.category}
            delay={Math.min(index, 5) * 0.05}
            className="grid gap-x-12 gap-y-5 border-b border-hairline py-8 md:grid-cols-12"
          >
            <dt className="md:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded border border-hairline bg-surface text-primary">
                  {getIconComponent(icons, category.icon, "h-4 w-4")}
                </span>
                <span className="text-base font-medium text-foreground">
                  {category.category}
                </span>
              </div>
              <span className="mt-2 block pl-11 font-mono text-eyebrow uppercase text-muted-foreground">
                {category.items.length} technologies
              </span>
            </dt>

            <dd className="md:col-span-8">
              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill, i) => (
                  <li
                    key={i}
                    className="rounded border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {skill.trim()}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
