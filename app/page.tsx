import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Stack from '@/components/Stack';
import Projects from '@/components/Projects';
import GithubActivity from '@/components/GithubActivity';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import Education from '@/components/Education';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Stack />
        <Projects />
        <GithubActivity />
        <ExperienceTimeline />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
