import Header from './components/Header';
import Navigation from './components/Navigation';
import ContentSection from './components/ContentSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import Calculator from './components/Calculator';

export default function App() {
  const navLinks = [
    { label: 'Wstęp', url: '#wstep' },
    { label: 'Postulaty', url: '#postulaty' },
    { label: 'Obliczenia', url: '#obliczenia' },
    { label: 'Galeria', url: '#galeria' }
  ];

  const images = [
    { src: '/img/einstein.jpg', alt: 'Albert Einstein' },
    { src: '/img/emc2.svg', alt: 'Wzór E=mc2' }
  ];

  return (
    <div className="app">
      <Header title="Fizyka SWT - Szczególna Teoria Względności" />
      
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <ThemeToggle />
      </div>

      <Navigation links={navLinks} />
      
      <main>
        <ContentSection title="Wprowadzenie do STW" id="wstep">
          <p>
            Szczególna teoria względności (STW) została opublikowana przez Alberta Einsteina w 1905 roku. 
            Zrewolucjonizowała ona nasze postrzeganie czasu, przestrzeni i grawitacji, pokazując, że są one 
            względne i zależą od układu odniesienia obserwatora.
          </p>
        </ContentSection>

        <ContentSection title="Postulaty Einsteina" id="postulaty">
          <p>Cała teoria opiera się na dwóch fundamentalnych założeniach:</p>
          <ul>
            <li>
              <strong>Zasada względności:</strong> Prawa fizyki są jednakowe we wszystkich inercjalnych układach odniesienia.
            </li>
            <li>
              <strong>Stałość prędkości światła:</strong> Prędkość światła w próżni (c ≈ 299 792 458 m/s) jest taka sama dla wszystkich obserwatorów, niezależnie od ich ruchu względem źródła światła.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="Obliczenia i Dylatacja Czasu" id="obliczenia">
          <p>
            Jednym z najsłynniejszych wniosków płynących z STW jest dylatacja czasu. Oznacza to, że czas płynie 
            wolniej dla obiektów poruszających się z prędkościami bliskimi prędkości światła. 
            Możesz to sprawdzić za pomocą poniższego kalkulatora:
          </p>
          <Calculator />
        </ContentSection>

        <ContentSection title="Równoważność masy i energii" id="emc2">
          <p>
            Najbardziej znanym wzorem fizyki jest <strong>E = mc²</strong>. Wynika z niego, że masa i energia 
            są dwiema stronami tego samego medalu. Nawet niewielka ilość masy może zostać zamieniona 
            w ogromną ilość energii (i odwrotnie).
          </p>
        </ContentSection>

        <ContentSection title="Galeria" id="galeria">
          <Gallery images={images} />
        </ContentSection>
      </main>

      <Footer />
    </div>
  );
}