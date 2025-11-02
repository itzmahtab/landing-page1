import React from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Dishes from "./components/Dishes";
import About from "./components/About";
import Mission from "./components/Mission";
import Expertise from "./components/Expertise";
import Review from "./components/Review";
import Contact from "./components/Contact";
function App() {
  return (
    <>
      <main className="overflow-y-hidden text-neutral-300 antialiased">
        <Hero />
        <Navbar />
        <Dishes />
        <About/>
        <Mission/>
        <Expertise/>
        <Review/>
        <Contact/>
      </main>
    </>
  );
}

export default App;
