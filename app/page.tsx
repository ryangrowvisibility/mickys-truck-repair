import Schema from "./schema";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import HazardBand from "./components/HazardBand";
import Telemetry from "./components/Telemetry";
import Services from "./components/Services";
import Doctrine from "./components/Doctrine";
import Process from "./components/Process";
import Credentials from "./components/Credentials";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative isolate">
      <Schema />
      <Nav />
      <Hero />
      <HazardBand />
      <Telemetry />
      <Services />
      <Doctrine />
      <Process />
      <Credentials />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
