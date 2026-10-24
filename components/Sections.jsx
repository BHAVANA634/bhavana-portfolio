import { Reveal, GlowCard, SectionHead, Chips } from './ui';
import { about, skills, internship, training, education, certifications } from '@/lib/data';

const SECTION = 'py-24 max-md:py-16';
const GRID = 'grid gap-5 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]';

export function About() {
  return (
    <section id="about" className={SECTION}>
      <SectionHead title="About me" sub="Finance foundations, a data-first mindset." />
      <Reveal className="about grid gap-6 min-[861px]:grid-cols-[1.3fr_1fr]">
        <GlowCard>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </GlowCard>
        <GlowCard className="focus grid content-start gap-4">
          <div>
            <h4>Career direction</h4>
            <p>{about.direction}</p>
          </div>
          <div>
            <h4>Analytical interests</h4>
            <p>{about.interests}</p>
          </div>
        </GlowCard>
      </Reveal>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className={SECTION}>
      <SectionHead title="Technical skills" />
      <Reveal className="sk grid gap-5 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
        {skills.map(([group, items]) => (
          <GlowCard key={group}>
            <h3>{group}</h3>
            <Chips items={items} />
          </GlowCard>
        ))}
      </Reveal>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={SECTION}>
      <SectionHead title="Experience" />
      <Reveal className="tl">
        <GlowCard>
          <h3>{internship.role}</h3>
          <div className="meta">
            {internship.org} &middot; {internship.period}
          </div>
          <ul>
            {internship.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </GlowCard>
        <GlowCard className="tr">
          <h3>
            {training.title}
            <span className="badge">Training</span>
          </h3>
          <div className="meta">
            {training.org} &middot; {training.period}
          </div>
          <ul>
            <li>{training.note}</li>
          </ul>
        </GlowCard>
      </Reveal>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className={SECTION}>
      <SectionHead title="Education" />
      <Reveal className={GRID}>
        {education.map((e) => (
          <GlowCard key={e.title} className="ed">
            <h3>{e.title}</h3>
            <p>{e.org}</p>
            <span className="yr">{e.year}</span>
          </GlowCard>
        ))}
      </Reveal>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className={SECTION}>
      <SectionHead title="Certifications" />
      <Reveal className={GRID}>
        {certifications.map((c) => (
          <GlowCard key={c.title} className="ed">
            <h3>{c.title}</h3>
            <p>{c.org}</p>
          </GlowCard>
        ))}
      </Reveal>
    </section>
  );
}
