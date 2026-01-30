import React, { useState, useEffect } from 'react';

export default function NavegacionActiva() {
  const [rutaActiva, setRutaActiva] = useState('');

  useEffect(() => {
    setRutaActiva(window.location.pathname);
  }, []);

  const esRutaActiva = (ruta: string): boolean => {
    if (ruta === '/') {
      return rutaActiva === '/';
    }
    return rutaActiva.startsWith(ruta);
  };

  return null; // Este componente solo maneja la lógica, el HTML está en el Layout
}