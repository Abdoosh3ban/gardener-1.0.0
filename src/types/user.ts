export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'gardener' | 'manager';
  avatarUrl?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}
