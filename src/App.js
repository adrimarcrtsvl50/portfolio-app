import React from "react";
import Header from "./components/Header";
import LandingSection from "./components/LandingSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactMeSection from "./components/ContactMeSection";

export default function App() {
  return (
    <main>
      <Header />
      <LandingSection />
      <ProjectsSection />
      <ContactMeSection />
    </main>
  );
}