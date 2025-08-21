import Image from "next/image";
import Navbar from "./component/Navbar";
import Hero from "./component/AboutProject";
import HowItWorks from "./component/HowItWorks";
import Features from "./component/Features";
import Report from "./component/Report";
import Rewards from "./component/Rewards";
import StatsImpact from "./component/StatsImpact";
import Collaboration from "./component/Collaboration";
import Testimonials from "./component/Testimonials";
import ContactHelp from "./component/ContactHelp";
import Footer from "./component/Footer";

export default function Home() {
  return (
   <div>
    <div className="mb-20">
      <Navbar/>
    </div>
   <Hero/>
   <HowItWorks/>
   <Features/>
   <Report/>
   <Rewards/>
   <StatsImpact/>
   <Collaboration/>
   <Testimonials/>
   <ContactHelp/>
   <Footer/>
   </div>
  );
}
