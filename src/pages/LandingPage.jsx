import GlobalStyle from "../styles/GlobalStyle";
import AutoScrollLayout from "../components/AutoScrollLayout";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import FeatureSection from "../components/FeatureSection";
import PreviewSection from "../components/PreviewSection";
import TimelineSection from "../components/TimelineSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <>
      <GlobalStyle />
      <AutoScrollLayout>
        <HeroSection />
        <AboutSection />
        <FeatureSection />
        <PreviewSection />
        <TimelineSection />
        <CTASection />
        <Footer />
      </AutoScrollLayout>
    </>
  );
};

export default LandingPage;