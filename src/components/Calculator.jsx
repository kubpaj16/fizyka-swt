import { useState } from 'react';

export default function Calculator() {
  const [velocity, setVelocity] = useState(0);
  const [result, setResult] = useState(1);

  const calculateDilation = () => {
    const c = 299792458; 
    // Dla ułatwienia przyjmujemy, że użytkownik podaje % prędkości światła (0-99)
    const v = (velocity / 100) * c;

    if (velocity >= 100) {
      setResult("Nie można osiągnąć prędkości światła!");
      return;
    }
    
    if (velocity < 0) {
      setResult("Prędkość nie może być ujemna!");
      return;
    }

    const lorentz = 1 / Math.sqrt(1 - (v * v) / (c * c));
    setResult(lorentz.toFixed(4));
  };

  return (
    <div className="calculator" style={{ margin: '20px 0', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Kalkulator Dylatacji Czasu</h3>
      <p>Podaj prędkość jako procent prędkości światła (0-99):</p>
      <input
        type="number"
        value={velocity}
        onChange={(e) => setVelocity(e.target.value)}
        min="0"
        max="99"
        style={{ padding: '5px', marginRight: '10px' }}
      />
      <button onClick={calculateDilation} style={{ padding: '5px 15px' }}>
        Oblicz
      </button>
      <p style={{ marginTop: '10px' }}>Czynnik Lorentza (gamma): <strong>{result}</strong></p>
    </div>
  );
}