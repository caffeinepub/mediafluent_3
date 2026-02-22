import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import WhyChooseSection from './components/WhyChooseSection';
import HowItWorksBuyers from './components/HowItWorksBuyers';
import HowItWorksSellers from './components/HowItWorksSellers';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <WhyChooseSection />
      <HowItWorksBuyers />
      <HowItWorksSellers />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
