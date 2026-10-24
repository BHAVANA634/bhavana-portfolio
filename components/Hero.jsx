import HeroScene from './HeroScene';
import { profile } from '@/lib/data';

export default function Hero() {
  const [first, last] = [profile.name.split(' ')[0], profile.name.split(' ').slice(1).join(' ')];
  return (
    <section
      id="home"
      className="grid items-center gap-10 pb-[70px] pt-10 min-[861px]:min-h-[calc(100vh-64px)] min-[861px]:grid-cols-[1.05fr_1fr] min-[861px]:pt-[72px]"
    >
      <div>
        <span className="pill">
          <b />
          {profile.availability}
        </span>
        <h1>
          {first} <span className="grad">{last}</span>
        </h1>
        <div className="sub">{profile.title}</div>
        <p className="mb-8 max-w-[50ch] text-muted">{profile.intro}</p>
        <div className="flex flex-wrap gap-3">
          <a className="btn p" href="#projects">View projects</a>
          <a className="btn" href={profile.resume} download>Download resume</a>
          <a className="btn" href="#contact">Contact me</a>
        </div>
      </div>
      <HeroScene />
    </section>
  );
}
