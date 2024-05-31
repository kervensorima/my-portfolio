import { useEffect } from "react";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import Resume from "./Resume";
import Services from "./Services";
import Skills from "./Skills";
import Projects from "./Projects";
import { Toaster } from "sonner";

const Main = () => {
  useEffect(() => {
    document.title = "My personal portfolio reach me out";
  }, []);

  return (
    <>
      <div>
        <NavBar />
        <main
          id="main"
          role="main"
          className="h-auto z-[0000] w-[100%] px-2 py-6"
        >
          <Home />

          <About />

          <Services />

          <Skills />

          <Projects />

          <Resume />

          <Contact />
        </main>

        <Footer />
      </div>
      
      
      <Toaster />

    </>
  );
};

export default Main;
