// app/page.js
'use client' // <- Necesitas esta línea para usar useState

import { useSearchParams } from 'next/navigation';

// Componentes para cada página
function InicioPage() {
  return <h1>Página de Inicio</h1>;
}

function HombrePage() {
  return <h1>Página de Hombres</h1>;
}

function MujeresPage() {
  return <h1>Página de Mujeres</h1>;
}

function CarritoPage() {
  return <h1>Página del Carrito</h1>;
}

function LoginPage() {
  return <h1>Página de Login</h1>;
}

export default function HomePage() {
  // Obtenemos el parámetro de la URL
  const searchParams = useSearchParams();
  const page = searchParams.get('page');

  // Mostramos el componente según el parámetro de la URL
  let currentPage = <InicioPage />;
  if (page === 'hombre') {
    currentPage = <HombrePage />;
  } else if (page === 'mujeres') {
    currentPage = <MujeresPage />;
  } else if (page === 'carrito') {
    currentPage = <CarritoPage />;
  } else if (page === 'login') {
    currentPage = <LoginPage />;
  }

  return (
    <main>
      {currentPage}
    </main>
  );
}