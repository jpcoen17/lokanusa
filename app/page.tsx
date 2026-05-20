import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Tentang from "./components/Tentang";
import Menu from "./components/Menu";
import Suasana from "./components/Suasana";
import Acara from "./components/Acara";
import Testimonials from "./components/Testimonials";
import Lokasi from "./components/Lokasi";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Tentang />
      <Menu />
      <Suasana />
      <Acara />
      <Testimonials />
      <Lokasi />
      <Footer />
    </main>
  );
}
