'use client';

import { Hero } from '@/components/sections/Hero';
import { AboutMe } from '@/components/sections/AboutMe';
import { ProjectsGallery } from '@/components/sections/ProjectsGallery';
import { SkillsRibbon } from '@/components/sections/SkillsRibbon';
import { ContactPortal } from '@/components/sections/ContactPortal';

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <Hero />

      {/* About Me Section */}
      <AboutMe />

      {/* Projects Gallery Section */}
      <ProjectsGallery />

      {/* Skills Ribbon Section */}
      <SkillsRibbon />

      {/* Contact Portal Section */}
      <ContactPortal />
    </main>
  );
}
