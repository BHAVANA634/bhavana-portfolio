import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import { About, Skills, Experience, Education, Certifications } from '@/components/Sections';
import { profile } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-[1120px] px-6">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <footer className="py-8 pb-12 text-center text-sm text-muted">
        {profile.name} &middot; {profile.location}
      </footer>
    </>
  );
}
