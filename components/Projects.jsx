
'use client';

import { projects } from '@/lib/data';
import { Reveal, GlowCard, SectionHead, Chips } from './ui';

export default function Projects() {
  return (
    <section id="projects" className="py-24 max-md:py-16">
      <SectionHead
        title="Projects"
        sub="Explore my work in data analytics, machine learning and Generative AI."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title}>
            <GlowCard as="article" className="proj">
              <p className="text-sm text-cyan mb-2">
                Project {index + 1}
              </p>

              <h3>{project.title}</h3>

              <p className="intro">{project.intro}</p>

              <div className="mt-5">
                <h4>Project Details</h4>
                <ul>
                  {project.details.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Chips items={project.tools} />
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
