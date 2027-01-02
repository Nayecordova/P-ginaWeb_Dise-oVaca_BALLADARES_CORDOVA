import { apiRequest } from '../../../core/api';
import type { User } from '../../auth/services/auth.service';

export async function updatePerfil(id: number, data: Omit<User, 'id'>): Promise<User> {
  const user = await apiRequest<User>(`/users/${id}`, { method: 'PATCH', body: data });
  localStorage.setItem('lavaca-user', JSON.stringify(user));
  return user;
}
