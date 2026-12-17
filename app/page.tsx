import React from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { WorkSection } from "@/components/sections/work-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { AboutEducationSection } from "@/components/sections/about-education-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { AchievementsCertsSection } from "@/components/sections/achievements-certs-section";
import { GitHubLearningSection } from "@/components/sections/github-learning-section";
import { ContactSection } from "@/components/sections/contact-section";
import { getGitHubSnapshot } from "@/lib/github";
import {
  HAS_CONFIRMED_PRODUCTION_URL,
  PROFILE,
  SITE_URL,
} from "@/data/portfolio";

export default async function HomePage() {
  const githubSnapshot = await getGitHubSnapshot();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    ...(HAS_CONFIRMED_PRODUCTION_URL ? { url: SITE_URL } : {}),
    email: PROFILE.email,
    jobTitle: "AI Consulting Intern & B.Tech Information Technology Student",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.institution,
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Software Engineering",
      "Full-Stack Development",
      "LLM Routing",
    ],
    sameAs: [PROFILE.github, PROFILE.linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HeroSection />
      <WorkSection />
      <ExperienceSection />
      <AboutEducationSection />
      <SkillsSection />
      <AchievementsCertsSection />
      <GitHubLearningSection snapshot={githubSnapshot} />
      <ContactSection />
    </>
  );
}
