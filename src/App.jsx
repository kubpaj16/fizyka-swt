import Header from './components/Header';
import Navigation from './components/Navigation';
import ContentSection from './components/ContentSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  // Dane przekazywane przez props
  const navLinks = [
    { label: 'Start', url: '#' },
    { label: 'Teoria', url: '#teoria' },
    { label: 'Galeria', url: '#galeria' }
  ];

  // Podpięte Twoje obrazki
  const images = [
    { src: '/img/einstein.jpg', alt: 'Albert Einstein' },
    { src: '/img/emc2.svg', alt: 'Wzór E=mc2' }
  ];

  return (
    <div className="app">
      <Header title="Fizyka SWT - Szczególna Teoria Względności" />
      <Navigation links={navLinks} />
      
      <main>
        <ContentSection title="Wprowadzenie do STW">
          <p>Tutaj wklej swój dotychczasowy tekst z pracy domowej (np. o postulatach Einsteina).</p>
        </ContentSection>

        <ContentSection title="Galeria">
          <Gallery images={images} />
        </ContentSection>
      </main>

      <Footer />
    </div>
  );
}