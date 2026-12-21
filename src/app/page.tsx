import { ApproachSection } from "@/components/approach-section";
import { ContactSection } from "@/components/contact-section";
import { EducationSection } from "@/components/education-section";
import { FocusProvider } from "@/components/focus-context";
import { Footer } from "@/components/footer";
import { GithubActivitySection } from "@/components/github-activity";
import { Hero } from "@/components/hero";
import { LeetCodeSection } from "@/components/leetcode-section";
import { MoreGithubStrip } from "@/components/more-github-strip";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import { ReplayDemo } from "@/components/replay-demo";
import { SkillsSection } from "@/components/skills-section";
import { getGitHubActivity } from "@/lib/github";
import { getLeetCodeStats } from "@/lib/leetcode";

export default async function HomePage() {
  const [githubData, leetcodeData] = await Promise.all([
    getGitHubActivity(),
    getLeetCodeStats(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <FocusProvider>
          <Hero />
          <ReplayDemo />
          <ProjectsSection />
          <MoreGithubStrip />
          <ApproachSection />
          <SkillsSection />
        </FocusProvider>
        <GithubActivitySection data={githubData} />
        <LeetCodeSection data={leetcodeData} />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
