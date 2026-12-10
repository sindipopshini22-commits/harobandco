import Nav from "./components/Nav";
import ScrollHero from "./components/ScrollHero";
import Intro from "./components/Intro";
import Residences from "./components/Residences";
import Market from "./components/Market";
import Team from "./components/Team";
import Inquiry from "./components/Inquiry";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <ScrollHero />
        <Intro />
        <Residences />
        <Market />
        <Team />
        <Inquiry />
      </main>
      <Footer />
    </>
  );
}
