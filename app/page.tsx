import Header from "@/components/common/Header";
import AboutSection from "@/components/home/AboutSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import HeroSection from "@/components/home/HeroSection";
import SkillsSection from "@/components/home/SkillsSection";

export default function Home() {

  return (
    <main>
      <Header/>
      <HeroSection/>
      <SkillsSection/>
      <AboutSection/>
      <FeaturedProjects/>
    </main>
  );
}
