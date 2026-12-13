import { useState } from 'react';

export default function Navigation({ links }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav>
      <button onClick={() => setIsOpen(!isOpen)}>☰ Menu</button>
      {isOpen && (
        <ul>
          {links.map((link, index) => (
            <li key={index}><a href={link.url}>{link.label}</a></li>
          ))}
        </ul>
      )}
    </nav>
  );
}