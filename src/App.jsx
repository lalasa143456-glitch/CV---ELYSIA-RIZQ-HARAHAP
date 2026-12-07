import { cvData } from './data/cv';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrainingSection from './components/TrainingSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#konten-utama" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        brandName={cvData.personal.name}
        initials={cvData.personal.initials}
        links={cvData.navigation}
      />

      <main id="konten-utama">
        <Hero personal={cvData.personal} summary={cvData.summary} />
        <TrainingSection trainings={cvData.trainings} />
        <EducationSection education={cvData.education} />
        <SkillsSection skills={cvData.skills} />
        <ContactSection personal={cvData.personal} />
      </main>

      <Footer name={cvData.personal.name} />
    </>
  );
}
