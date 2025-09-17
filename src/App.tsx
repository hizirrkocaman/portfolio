import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";

const App = () => {
  return (
    <div className="flex flex-col items-center bg-slate-50 min-h-screen">
      <div className="flex flex-col max-w-3xl gap-12 sm:gap-24 p-4">
        <Navbar />
        <Hero />
        <Skills />
        <Footer />
      </div>
    </div>
  );
};

export default App;
