import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import Resume from "./Resume";
import Services from "./Services";
import Skills from "./Skills";

const Main = () => {
  return (
    <>
      <div>
        <NavBar />
t
        <main id="main" role="main" className="main  z-[0000] w-[100%]">
          <Home />

          <About />

          <Services />

          <Skills />

          <Resume />

          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Main;
