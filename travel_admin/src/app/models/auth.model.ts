export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  roleId?: string;
  roleName?: string;
  permissions?: string[];
  avatar: string;
  phone?: string | { internationalNumber?: string; number?: string };
  department?: string;
  status?: string;
  lastLogin?: string;
  createdAt?: string;
  password?: string;
}

export interface AuthResponse {
  token: string;
  user: AdminUser;
  expiresIn: number;
}
