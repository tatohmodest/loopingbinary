import Hero from "@/components/home/Hero";
import Tiles from "@/components/home/Tiles";
import LbmStory from "@/components/home/LbmStory";
import LbpayStory from "@/components/home/LbpayStory";
import PathPicker from "@/components/home/PathPicker";
import Latest from "@/components/home/Latest";
import Reveal from "@/components/home/Reveal";
import ProjectGallery from "@/components/ProjectGallery";
import LoopPulse from "@/components/LoopPulse";
import WhyStrip from "@/components/WhyStrip";
import ContactBlast from "@/components/ContactBlast";
import "./home.css";

export default function Home() {
  return (
    <main id="main" className="home-x">
      <Reveal />
      <Hero />
      <Tiles />
      <LbmStory />
      <LbpayStory />
      <PathPicker />
      <ProjectGallery />
      <Latest />
      <LoopPulse />
      <WhyStrip />
      <ContactBlast />
    </main>
  );
}
