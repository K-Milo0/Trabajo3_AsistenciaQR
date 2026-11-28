import { createContext, useContext, useMemo, useState } from 'react';

const SesionContext = createContext(null);

/** Estado compartido entre las cuatro pantallas: sesión activa y nombre del alumno. */
export function SesionProvider({ children }) {
  const [sesion, setSesion] = useState(null);
  const [nombreAlumno, setNombreAlumno] = useState('');

  const valor = useMemo(
    () => ({ sesion, setSesion, nombreAlumno, setNombreAlumno }),
    [sesion, nombreAlumno]
  );

  return <SesionContext value={valor}>{children}</SesionContext>;
}

export function useSesion() {
  const ctx = useContext(SesionContext);
  if (!ctx) throw new Error('useSesion debe usarse dentro de SesionProvider');
  return ctx;
}
