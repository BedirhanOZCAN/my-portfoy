import Navbar from "../components/sections/Navbar";
import Hero from "../components/sections/Hero";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Blog from "../components/sections/Blog";
import Iletisim from "../components/sections/Iletisim";
import Footer from "../components/sections/Footer";

const sayfaKapsayiciSiniflari = [
  "min-h-screen overflow-x-hidden",
  "bg-zemin font-sans text-metin",
].join(" ");

function Home() {
  return (
    <div className={sayfaKapsayiciSiniflari}>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Blog />
        <Iletisim />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
