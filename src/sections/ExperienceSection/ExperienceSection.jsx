import { Reveal, SectionHeader } from "../../components/ui";
import { EXPERIENCES } from "../../data/resumeData";
import { ExperienceCard } from "./ExperienceCard";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 border-t" style={{ borderColor: "var(--line)" }}>
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <SectionHeader
            n="03"
            eyebrow="Experience"
            title="Engagements"
            subtitle="Most recent first. Stack tags show primary technologies used on each engagement."
          />
        </Reveal>
        {EXPERIENCES.map((exp, i) => (
          <ExperienceCard key={exp.code} exp={exp} delay={i * 60} />
        ))}
      </div>
    </section>
  );
}
