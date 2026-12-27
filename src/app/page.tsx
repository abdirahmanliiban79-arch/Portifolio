import { Nav } from "@/components/navigation/Nav";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { AgentWorkflow } from "@/components/sections/AgentWorkflow";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { ViewCv } from "@/components/sections/ViewCv";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <AgentWorkflow />
        <Services />
        <Skills />
        <Experience />
        <ViewCv />
      </main>
      <Footer />
    </>
  );
}
