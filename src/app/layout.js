// app/layout.js
import Header from '../components/Header'; // <-- Importa el componente
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header /> {/* <-- Coloca el Header aquí */}
        {children}
      </body>
    </html>
  );
}