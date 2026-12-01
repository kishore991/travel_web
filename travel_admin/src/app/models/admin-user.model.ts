export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  roleId: string;
  roleName: string;
  department: string;
  avatar: string;
  status: 'Active' | 'Suspended';
  lastLogin: string;
  phone: string;
  createdAt: string;
}

export type AdminUser = AdminUserRecord;

