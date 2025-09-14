
import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <Link href="/">
          Mi Tienda
        </Link>
      </div>
      <nav className="header-center">
        <ul>
          <li><Link href="/">Inicio</Link></li>
          <li><Link href="/hombre">Hombre</Link></li>
          <li><Link href="/mujeres">Mujeres</Link></li>
        </ul>
      </nav>
      <div className="header-right">
        <Link href="/carrito">
          Carrito
        </Link>
        <Link href="/login">
          Login
        </Link>
      </div>
    </header>
  );
}