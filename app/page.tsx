import Comparison from "./components/Landingpage/Comparison";
import Contact from "./components/Landingpage/Contact";
import Features from "./components/Landingpage/Features";
import Footer from "./components/Landingpage/Footer";
import Impact from "./components/Landingpage/Impact";
import Navbar from "./components/Landingpage/Navbar";
import PlatformPreview from "./components/Landingpage/PlatformPreview";
import Problem from "./components/Landingpage/Problem";
import Solution from "./components/Landingpage/Solution";
import Hero from "./components/Landingpage/Hero";

export default function LandingPage() {
  return (
    <div className="w-full">
<Navbar></Navbar>
<Hero></Hero>
<Problem></Problem>
<Solution></Solution>
<Features></Features>
<PlatformPreview></PlatformPreview>
<Impact></Impact>
<Comparison></Comparison>
<Contact></Contact>
<Footer></Footer>
    </div>
  );
}
