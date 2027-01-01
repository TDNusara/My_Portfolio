import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Navbar } from '../../components/common/Navbar';
import { ScrollProgress } from '../../components/common/ScrollProgress';
import { ScrollToTop } from '../../components/common/ScrollToTop';
import { Footer } from '../../components/common/Footer';
import { HeroSection } from '../../components/public/HeroSection';
import { TechMarquee } from '../../components/public/TechMarquee';
import { AboutSection } from '../../components/public/AboutSection';
import { SkillsSection } from '../../components/public/SkillsSection';
import { ProjectsSection } from '../../components/public/ProjectsSection';
import { ExperienceSection } from '../../components/public/ExperienceSection';
import { EducationSection } from '../../components/public/EducationSection';
import { AchievementsSection } from '../../components/public/AchievementsSection';
import { CertificationsSection } from '../../components/public/CertificationsSection';
import { ContactSection } from '../../components/public/ContactSection';

export const HomePage: React.FC = () => {
  const {
    profile,
    projects,
    skills,
    experiences,
    educations,
    certifications,
    achievements,
  } = usePortfolio();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19] text-slate-800 dark:text-slate-100 flex flex-col overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      <main className="flex-1 overflow-x-hidden">
        <HeroSection profile={profile} />
        <TechMarquee />
        <AboutSection profile={profile} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <ExperienceSection experiences={experiences} />
        <EducationSection educations={educations} />
        <AchievementsSection achievements={achievements} />
        <CertificationsSection certifications={certifications} />
        <ContactSection profile={profile} />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};
