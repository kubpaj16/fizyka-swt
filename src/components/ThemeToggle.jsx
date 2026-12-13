import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Zakładam, że w Twoim starym CSS ciemny motyw dodawał klasę do <body>. 
    // Jeśli klasa nazywała się inaczej (np. "dark"), zmień ją poniżej.
    if (isDark) {
      document.body.classList.add('dark-mode'); 
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDark]);

  return (
    <button onClick={() => setIsDark(!isDark)} style={{ margin: '10px', padding: '5px 10px' }}>
      {isDark ? '☀️ Jasny motyw' : '🌙 Ciemny motyw'}
    </button>
  );
}