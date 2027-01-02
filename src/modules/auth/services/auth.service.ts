import { apiRequest } from '../../../core/api';
import type { LoginCredentials } from '../../../design-system/organisms/LoginForm/LoginForm';

export type User = {
  id: number;
  name: string;
  lastName: string;
  identificationNumber: string;
  email: string;
};

export type RegisterData = Omit<User, 'id'> & { password: string };

export async function login(credentials: LoginCredentials): Promise<User> {
  const user = await apiRequest<User>('/users/login', { method: 'POST', body: credentials });
  localStorage.setItem('lavaca-user', JSON.stringify(user));
  return user;
}

export function register(data: RegisterData): Promise<User> {
  return apiRequest<User>('/users/register', { method: 'POST', body: data });
}

export function getCurrentUser(): User | null {
  return JSON.parse(localStorage.getItem('lavaca-user') ?? 'null');
}
