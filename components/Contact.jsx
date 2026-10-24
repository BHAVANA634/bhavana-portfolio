import { Reveal, GlowCard } from './ui';
import { profile } from '@/lib/data';

export default function Contact() {
  return (
    <section id="contact" className="py-24 max-md:py-16">
      <Reveal>
        <GlowCard className="contact">
          <h2>
            Let’s <span className="grad">connect</span>
          </h2>
          <p>I’m open to Data Analyst, Junior Data Analyst, MIS / Reporting Analyst and Business Analyst roles.</p>
          <div className="rows mb-8 grid justify-items-center gap-2.5">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              {profile.linkedinLabel}
            </a>
            {profile.github ? (
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                {profile.github.replace('https://', '')}
              </a>
            ) : (
              <span className="ph">GitHub URL to be added</span>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a className="btn p" href={`mailto:${profile.email}`}>Send an email</a>
            <a className="btn" href={profile.resume} download>Download resume</a>
          </div>
        </GlowCard>
      </Reveal>
    </section>
  );
}
