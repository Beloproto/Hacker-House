import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { ProgramDetails } from "./components/ProgramDetails";
import { Application } from "./components/Application";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <ProgramDetails />
      <Application />
      <Footer />
    </div>
  );
}