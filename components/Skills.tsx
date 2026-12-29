import { Award, GraduationCap } from "lucide-react";
import { education, skillGroups } from "@/lib/data";
import type { SkillGroup } from "@/lib/data";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Badge } from "./ui/Badge";
import { CardStack } from "./ui/CardStack";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title="Tech stack & academic merit"
      description="The toolset behind the systems below — chosen for maintainability under real production load, not novelty."
      muted
    >
      <Reveal>
        <CardStack
          label="Skills and education"
          cards={[
            ...skillGroups.map((group) => ({
              title: group.title,
              content: <SkillCard group={group} />,
            })),
            { title: "Academic merit", content: <AcademicCard /> },
          ]}
        />
      </Reveal>
    </Section>
  );
}

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <div className="h-full rounded-2xl border border-line bg-surface p-7">
      <h3 className="text-base font-semibold tracking-tight text-fg">
        {group.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-subtle">
        {group.description}
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {group.items.map((item) => (
          <Badge key={item}>{item}</Badge>
        ))}
      </div>
    </div>
  );
}

function AcademicCard() {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-panel p-7 text-panel-fg">
      <div>
        <div className="flex items-center gap-2.5">
          <GraduationCap className="h-5 w-5 text-accent-200" aria-hidden />
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent-200">
            Academic merit
          </span>
        </div>
        <h3 className="mt-5 text-base font-semibold leading-snug">
          {education.degree}
        </h3>
        <p className="mt-1.5 text-sm text-panel-fg-muted">
          Concentration in {education.concentration}
        </p>
        <p className="mt-4 text-sm text-panel-fg-muted">{education.institution}</p>
        <p className="mt-1 text-xs text-panel-fg-muted">{education.period}</p>

        <div className="mt-5 border-t border-panel-fg/10 pt-5">
          <p className="text-sm font-medium">{education.previous.institution}</p>
          <p className="mt-1 text-xs text-panel-fg-muted">
            {education.previous.major} · {education.previous.period}
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-end justify-between border-t border-panel-fg/10 pt-6">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-panel-fg-muted">GPA</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">
            {education.gpa}
          </p>
        </div>
        <Award className="h-8 w-8 text-accent-600" aria-hidden />
      </div>
    </div>
  );
}
