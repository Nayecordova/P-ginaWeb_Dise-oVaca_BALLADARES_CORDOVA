import { useEffect, useState } from 'react';
import { apiRequest } from '../../../core/api';
import { getCurrentUser } from '../../auth/services/auth.service';
import type { Vaca } from '../models/vaca.model';

// En la API, las vacas se llaman "metas"
type Meta = {
  id: number;
  name: string;
  description: string;
  currentAmount: number;
  targetAmount: number;
  invitedUserIds: number[];
};

export type Aporte = { id: number; contributorId: number; amount: number; status: string };

function toVaca(meta: Meta): Vaca {
  return {
    id: String(meta.id),
    nombre: meta.name,
    descripcion: meta.description,
    recaudado: meta.currentAmount,
    meta: meta.targetAmount,
    integrantes: meta.invitedUserIds.map((id) => `Usuario ${id}`),
  };
}

export function useVacas() {
  const [vacas, setVacas] = useState<Vaca[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest<Meta[]>(`/metas?ownerId=${getCurrentUser()?.id}`)
      .then((metas) => setVacas(metas.map(toVaca)))
      .catch((e: Error) => setError(e.message));
  }, []);

  return { vacas, error };
}

export function useVaca(id: string) {
  const [vaca, setVaca] = useState<Vaca>();
  const [aportes, setAportes] = useState<Aporte[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      apiRequest<Meta>(`/metas/${id}`),
      apiRequest<Aporte[]>(`/metas/${id}/aportes`),
    ])
      .then(([meta, lista]) => {
        setVaca(toVaca(meta));
        setAportes(lista);
      })
      .catch((e: Error) => setError(e.message));
  }, [id]);

  return { vaca, aportes, error };
}

export function createVaca(data: { name: string; description: string; targetAmount: number }) {
  return apiRequest<Meta>('/metas', {
    method: 'POST',
    body: { ...data, ownerId: getCurrentUser()?.id },
  });
}
