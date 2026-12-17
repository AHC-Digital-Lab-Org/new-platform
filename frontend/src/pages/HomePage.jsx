import { useOutletContext } from 'react-router';
import { getContent } from './landing/content/index.js';
import AudienceSection from './landing/AudienceSection.jsx';
import ClosingSection from './landing/ClosingSection.jsx';
import HeroSection from './landing/HeroSection.jsx';
import HowItWorksSection from './landing/HowItWorksSection.jsx';
import ImpactSection from './landing/ImpactSection.jsx';
import ImpactStorySection from './landing/ImpactStorySection.jsx';
import LandingFooter from './landing/LandingFooter.jsx';
import ToolsSection from './landing/ToolsSection.jsx';

export default function HomePage() {
  const { language } = useOutletContext();
  const content = getContent(language);

  return (
    <>
      <HeroSection content={content.hero} />
      <ImpactSection content={content.impact} language={language} />
      <AudienceSection content={content.audiences} />
      <HowItWorksSection content={content.howItWorks} />
      <ToolsSection content={content.tools} />
      <ImpactStorySection content={content.impactStory} />
      <ClosingSection content={content.closing} />
      <LandingFooter content={content.footer} />
    </>
  );
}
