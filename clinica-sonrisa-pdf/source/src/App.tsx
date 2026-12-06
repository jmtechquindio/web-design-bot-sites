import React from "react";
import { SECTIONS } from "./data/siteContent";
import { SectionRenderer } from "./components/SectionRenderer";

export function App() {
  return (
    <main>
      {SECTIONS.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </main>
  );
}

export default App;
