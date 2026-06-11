import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Listen from "@/components/Listen";
import Gigs from "@/components/Gigs";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import WaveformDivider from "@/components/WaveformDivider";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WaveformDivider />
        <Listen />
        <WaveformDivider />
        <Gigs />
        <WaveformDivider />
        <About />
        <WaveformDivider />
        <Gallery />
        <WaveformDivider />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
