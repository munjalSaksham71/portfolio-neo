import { HeroSection } from '@/components/hero/hero-section';
import { TechMarquee } from '@/components/marquee/tech-marquee';
import { AboutSection } from '@/components/about/about-section';
import { ImpactStats } from '@/components/stats/impact-stats';
import { ExperienceTimeline } from '@/components/experience/timeline';
import { WorkHorizontal } from '@/components/work/work-horizontal';
import { SkillsBento } from '@/components/skills/skills-bento';
import { ContactSection } from '@/components/contact/contact-section';

export default function HomePage() {
  return (
    <main id="top" className="relative">
      <HeroSection />
      <TechMarquee />
      <AboutSection />
      <ImpactStats />
      <ExperienceTimeline />
      <WorkHorizontal />
      <SkillsBento />
      <ContactSection />
    </main>
  );
}
