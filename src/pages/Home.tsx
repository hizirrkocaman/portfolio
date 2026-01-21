import Hero from "../components/Hero";
import Skills from "../components/Skills";

const Home = () => {
  return (
    <div className="flex flex-col gap-6">
      <Hero />
      <Skills />
    </div>
  );
};

export default Home;
