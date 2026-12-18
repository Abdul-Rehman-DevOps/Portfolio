import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Releases from '@/components/Releases';
import Systems from '@/components/Systems';
import Stack from '@/components/Stack';
import Principles from '@/components/Principles';
import Closing from '@/components/Closing';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Releases />
        <Systems />
        <Stack />
        <Principles />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
