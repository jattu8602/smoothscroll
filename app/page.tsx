import Preloader from "./components/Preloader";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import NewPyramid from "./components/NewPyramid";

export default function Home() {
  return (
    <main>
      <Preloader />
      <Hero />
      <Stats />
      <NewPyramid />
    </main>
  );
}
