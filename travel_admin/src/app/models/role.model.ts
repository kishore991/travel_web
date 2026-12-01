export interface AppPermission {
  key: string;
  label: string;
  module: string;
  description: string;
}

export type PermissionItem = AppPermission;
export type AdminRole = Role;

export interface Role {
  id: string;
  name: string;
  slug: string;
  description: string;
  badgeColor: 'teal' | 'blue' | 'amber' | 'purple' | 'red' | 'gray';
  isSystem: boolean;
  permissions: string[];
}

export const AVAILABLE_PERMISSIONS: AppPermission[] = [
  // Destinations
  { key: 'destinations.view', label: 'View Destinations', module: 'Destinations', description: 'Browse and view luxury destinations' },
  { key: 'destinations.manage', label: 'Manage Destinations', module: 'Destinations', description: 'Create and edit destination sanctuaries' },
  { key: 'destinations.delete', label: 'Delete Destinations', module: 'Destinations', description: 'Permanently remove destinations' },

  // Tour Packages
  { key: 'packages.view', label: 'View Packages', module: 'Tour Packages', description: 'Browse all tour packages and itineraries' },
  { key: 'packages.manage', label: 'Manage Packages', module: 'Tour Packages', description: 'Create and update tour packages' },
  { key: 'packages.delete', label: 'Delete Packages', module: 'Tour Packages', description: 'Permanently remove tour packages' },

  // Categories
  { key: 'categories.view', label: 'View Categories', module: 'Categories', description: 'Browse experience categories' },
  { key: 'categories.manage', label: 'Manage Categories', module: 'Categories', description: 'Create and update experience categories' },
  { key: 'categories.delete', label: 'Delete Categories', module: 'Categories', description: 'Permanently remove categories' },

  // Bookings
  { key: 'bookings.view', label: 'View Bookings', module: 'Bookings', description: 'View client reservation dossiers' },
  { key: 'bookings.manage', label: 'Manage Bookings', module: 'Bookings', description: 'Update status, confirm, and assign concierge' },
  { key: 'bookings.delete', label: 'Cancel & Delete Bookings', module: 'Bookings', description: 'Cancel or purge booking records' },

  // Customers
  { key: 'customers.view', label: 'View Client Profiles', module: 'Clients', description: 'View VIP client information' },
  { key: 'customers.manage', label: 'Manage Clients', module: 'Clients', description: 'Edit tier, VIP notes, and customer records' },

  // Reports
  { key: 'reports.view', label: 'View Analytics & Revenue', module: 'Reports', description: 'Access financial metrics and booking analytics' },

  // Security & Staff
  { key: 'users.manage', label: 'Manage Admin Users', module: 'Access Control', description: 'Invite, suspend, and edit staff accounts' },
  { key: 'roles.manage', label: 'Manage Roles & Permissions', module: 'Access Control', description: 'Create and customize permission roles' }
];

