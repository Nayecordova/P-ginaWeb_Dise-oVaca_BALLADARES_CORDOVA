import { apiRequest } from '../../../core/api';
import { getCurrentUser } from '../../auth/services/auth.service';

export type Aporte = { id: number; contributorId: number; amount: number; status: string };

export const listAportes = (vacaId: string) => apiRequest<Aporte[]>(`/metas/${vacaId}/aportes`);

export const createAporte = (vacaId: string, amount: number) =>
  apiRequest<Aporte>(`/metas/${vacaId}/aportes`, {
    method: 'POST',
    body: { contributorId: getCurrentUser()?.id, amount },
  });

// Solo el creador de la vaca puede confirmar o rechazar
export const respondAporte = (aporteId: number, action: 'confirmar' | 'rechazar') =>
  apiRequest<Aporte>(`/aportes/${aporteId}/${action}`, {
    method: 'PATCH',
    body: { ownerId: getCurrentUser()?.id },
  });
