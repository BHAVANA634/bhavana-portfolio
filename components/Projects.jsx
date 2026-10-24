'use client';
import { useRef, useState } from 'react';
import { project } from '@/lib/data';
import { Reveal, GlowCard, SectionHead, Chips } from './ui';

export default function Projects() {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  const tabs = project.tabs;

  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + tabs.length) % tabs.length;
    setI(n);
    refs.current[n]?.focus();
  };

  const tab = tabs[i];
  return (
    <section id="projects" className="py-24 max-md:py-16">
      <SectionHead
        title="Featured project"
        sub="Explore the project by topic. Visuals below are abstract illustrations, not real results."
      />
      <Reveal>
        <GlowCard as="article" className="proj">
          <h3>{project.title}</h3>
          <p className="intro">{project.intro}</p>

          <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Project details" onKeyDown={onKey}>
            {tabs.map((t, idx) => (
              <button
                key={t.label}
                ref={(el) => (refs.current[idx] = el)}
                role="tab"
                id={`tab-${idx}`}
                aria-selected={i === idx}
                aria-controls={`panel-${idx}`}
                tabIndex={i === idx ? 0 : -1}
                className="tab"
                onClick={() => setI(idx)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div key={i} className="panel" role="tabpanel" id={`panel-${i}`} aria-labelledby={`tab-${i}`}>
            {tab.text ? (
              <p>{tab.text}</p>
            ) : (
              <ul>
                {tab.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-8 grid gap-4 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
            <div className="vz">
              <h4>Contract type view</h4>
              <div className="cb"><i /><i /></div>
              <small>Month-to-month (left) shows higher churn than yearly (right). Heights are illustrative.</small>
            </div>
            <div className="vz">
              <h4>Model comparison</h4>
              <div className="nodes">
                <span className="nd">LR</span>
                <span className="nd">RF</span>
                <span className="nd">XGB</span>
              </div>
              <small>Three models implemented and compared. No scores shown.</small>
            </div>
            <div className="vz">
              <h4>Feature influence</h4>
              <div className="hb">
                {[92, 70, 52, 36, 22].map((w) => (
                  <i key={w} style={{ width: `${w}%` }} />
                ))}
              </div>
              <small>Abstract view of what SHAP explains. Not real values.</small>
            </div>
          </div>

          <div className="mt-6"><Chips items={project.tools} /></div>
          <p className="note">
            Source code:{' '}
            {project.github ? (
              <a className="text-cyan underline underline-offset-4" href={project.github} target="_blank" rel="noopener noreferrer">
                View on GitHub
              </a>
            ) : (
              <span className="ph">GitHub URL to be added</span>
            )}
          </p>
        </GlowCard>
      </Reveal>
    </section>
  );
}
