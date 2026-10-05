import { useEffect } from "react";
import { Toaster } from "sonner";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import Projects from "./Projects";
import Resume from "./Resume";
import Services from "./Services";
import Skills from "./Skills";

const Main = () => {
  useEffect(() => {
    document.title = "Kervens Orima — Full-stack Developer";
  }, []);

  return (
    <>
      <NavBar />
      <main id="main" className="overflow-hidden">
        <Home />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" richColors />
    </>
  );
};

export default Main;
