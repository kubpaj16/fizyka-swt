import Header from './components/Header';
import Navigation from './components/Navigation';
import ContentSection from './components/ContentSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle'; // <-- NOWE
import Calculator from './components/Calculator';   // <-- NOWE

export default function App() {
  const navLinks = [
    { label: 'Start', url: '#' },
    { label: 'Teoria', url: '#teoria' },
    { label: 'Galeria', url: '#galeria' }
  ];

  const images = [
    { src: '/img/einstein.jpg', alt: 'Albert Einstein' },
    { src: '/img/emc2.svg', alt: 'Wzór E=mc2' }
  ];

  return (
    <div className="app">
      <Header title="Fizyka SWT - Szczególna Teoria Względności" />
      
      {/* Przycisk motywu dodany pod nagłówkiem */}
      <div style={{ textAlign: 'center' }}>
        <ThemeToggle />
      </div>

      <Navigation links={navLinks} />
      
      <main>
        <ContentSection title="Wprowadzenie do STW">
          <p>Tutaj wklej swój dotychczasowy tekst z pracy domowej (np. o postulatach Einsteina).</p>
        </ContentSection>

        {/* Kalkulator dodany w sekcji głównej */}
        <ContentSection title="Obliczenia">
          <Calculator />
        </ContentSection>

        <ContentSection title="Galeria">
          <Gallery images={images} />
        </ContentSection>
      </main>

      <Footer />
    </div>
  );
}