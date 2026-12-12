import Header from "@/components/common/Header";
import AboutSection from "@/components/home/AboutSection";
import HeroSection from "@/components/home/HeroSection";
import SkillsSection from "@/components/home/SkillsSection";

export default function Home() {

  return (
    <main>
      <Header/>
      <HeroSection/>
      <SkillsSection/>
      <AboutSection/>
    </main>
  );
}
