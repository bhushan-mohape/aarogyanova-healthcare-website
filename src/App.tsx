import { Navbar } from "./components/sections/Navbar";
import { Hero } from "./components/sections/Hero";
import { QuickActions } from "./components/sections/QuickActions";
import { TrustStrip } from "./components/sections/TrustStrip";
import { About } from "./components/sections/About";
import { Services } from "./components/sections/Services";
import { FeaturedExperience } from "./components/sections/FeaturedExperience";
import { Doctors } from "./components/sections/Doctors";
import { Appointment } from "./components/sections/Appointment";
import { PatientJourney } from "./components/sections/PatientJourney";
import { Facilities } from "./components/sections/Facilities";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { Statistics } from "./components/sections/Statistics";
import { Insurance } from "./components/sections/Insurance";
import { PatientResources } from "./components/sections/PatientResources";
import { Testimonials } from "./components/sections/Testimonials";
import { HealthInsights } from "./components/sections/HealthInsights";
import { FAQ } from "./components/sections/FAQ";
import { Gallery } from "./components/sections/Gallery";
import { Location } from "./components/sections/Location";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";
import { FloatingUI } from "./components/sections/FloatingUI";

function App() {
  return (
    <div className="min-h-screen bg-offwhite pb-[76px] sm:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-navy-900 focus:shadow-premium"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <QuickActions />
        <TrustStrip />
        <About />
        <Services />
        <FeaturedExperience />
        <Doctors />
        <Appointment />
        <PatientJourney />
        <Facilities />
        <WhyChooseUs />
        <Statistics />
        <Insurance />
        <PatientResources />
        <Testimonials />
        <HealthInsights />
        <FAQ />
        <Gallery />
        <Location />
        <Contact />
      </main>

      <Footer />
      <FloatingUI />
    </div>
  );
}

export default App;
