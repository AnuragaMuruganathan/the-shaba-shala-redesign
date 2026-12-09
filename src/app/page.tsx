import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Welcome from "@/components/sections/Welcome";
import Experience from "@/components/sections/Experience";
import Practitioners from "@/components/sections/Practitioners";
import Location from "@/components/sections/Location";
import Rooms from "@/components/sections/Rooms";
import Journey from "@/components/sections/Journey";
import Packages from "@/components/sections/Packages";
import Moments from "@/components/sections/Moments";
import Terms from "@/components/sections/Terms";
import Dates from "@/components/sections/Dates";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Welcome />
        <Experience />
        <Practitioners />
        <Location />
        <Rooms />
        <Journey />
        <Packages />
        <Moments />
        <Terms />
        <Dates />
      </main>
      <Footer />
    </>
  );
}
