import { Cursor, Footer, Header, ScrollProgress } from './components/Chrome.jsx';
import { Capabilities, Cta, Hero, Marquee, Process, Studio, Work } from './components/Sections.jsx';

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-bg font-body text-ink antialiased">
      <Cursor />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Studio />
        <Capabilities />
        <Process />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
