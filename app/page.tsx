import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import Why from '@/components/sections/Why';
import Architecture from '@/components/sections/Architecture';
import InferenceDemo from '@/components/sections/InferenceDemo';
import Performance from '@/components/sections/Performance';
import Models from '@/components/sections/Models';
import Cli from '@/components/sections/Cli';
import Benchmarks from '@/components/sections/Benchmarks';
import Docs from '@/components/sections/Docs';
import Roadmap from '@/components/sections/Roadmap';
import CallToAction from '@/components/sections/CallToAction';
import Footer from '@/components/sections/Footer';
import TurboRuntime from '@/components/TurboRuntime';

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="grid-bg" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <Why />
        <Architecture />
        <InferenceDemo />
        <Performance />
        <Models />
        <Cli />
        <Benchmarks />
        <Docs />
        <Roadmap />
        <CallToAction />
      </main>
      <Footer />
      <TurboRuntime />
    </>
  );
}
