import { useEffect, useState } from 'react';
import type { Vaca } from '../models/vaca.model';

const MOCK_VACAS: Vaca[] = [
  {
    id: '1',
    nombre: 'Asado de fin de semestre',
    recaudado: 120,
    meta: 200,
    integrantes: ['Ana', 'Luis', 'Sofía'],
  },
  {
    id: '2',
    nombre: 'Regalo de grado',
    recaudado: 200,
    meta: 200,
    integrantes: ['Carlos', 'María'],
  },
];

export function useVacas(): Vaca[] {
  const [vacas, setVacas] = useState<Vaca[]>([]);

  useEffect(() => {
    setVacas(MOCK_VACAS);
  }, []);

  return vacas;
}
