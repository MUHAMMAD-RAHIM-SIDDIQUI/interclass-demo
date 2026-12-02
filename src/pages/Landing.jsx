import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import Features from '../components/sections/Features';
import HowItWorks from '../components/sections/HowItWorks';
import CTA from '../components/sections/CTA';
import ComingSoon from '../components/sections/ComingSoon';

export default function Landing() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <ComingSoon />
      <CTA />
      <Footer />
    </div>
  );
}
