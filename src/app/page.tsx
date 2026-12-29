import { getPortfolio } from "@/controllers/portfolio.controller";
import BuildInfo from "@/views/components/BuildInfo";
import ChatWidget from "@/views/components/ChatWidget";
import ContactModal from "@/views/components/ContactModal";
import MotionProvider from "@/views/components/MotionProvider";
import Road from "@/views/components/Road";
import Terminal from "@/views/components/Terminal";
import About from "@/views/sections/About";
import Contact from "@/views/sections/Contact";
import Education from "@/views/sections/Education";
import Experience, { Canada } from "@/views/sections/Experience";
import Flight from "@/views/sections/Flight";
import Hero from "@/views/sections/Hero";
import Nav from "@/views/sections/Nav";
import Projects from "@/views/sections/Projects";
import Services from "@/views/sections/Services";
import Skills from "@/views/sections/Skills";

// Route = entry point: ask the controller for the view model, hand it to the views.
export default async function Home() {
  const vm = await getPortfolio();

  return (
    <MotionProvider>
      <Nav projectCount={vm.projects.length} serviceCount={vm.services.length} />
      <main className="relative isolate overflow-x-clip">
        <Road />
        <Hero profile={vm.profile} tools={vm.mainTools} />
        <About profile={vm.profile} repoCount={vm.github.publicRepos} />
        <Projects projects={vm.projects} moreRepos={vm.moreRepos} />
        <Services services={vm.services} />
        <Experience items={vm.experiences} />
        <Flight />
        <Canada items={vm.experiences} />
        <Skills groups={vm.skills} usage={vm.skillUsage} />
        <Education education={vm.education} certifications={vm.certifications} />
        <Contact profile={vm.profile} year={vm.year} />
      </main>
      <ChatWidget />
      <Terminal vm={vm} />
      <BuildInfo readme={vm.readme} repoUrl={vm.profile.links.repo} />
      <ContactModal email={vm.profile.email} />
    </MotionProvider>
  );
}
