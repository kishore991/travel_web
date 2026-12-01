export interface ModuleItem {
  id: string;
  name?: string;
  code?: string | number;
  category?: string;
  status: 'Active' | 'Inactive' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  date?: string;
  amount?: number | string;
  customer?: string;
  email?: string;
  rating?: number;
  location?: string;
  description?: string;
  packageTitle?: string;
  customerName?: string;
  travelDate?: string;
  destinationName?: string;
  bookingStatus?: string;
  phone?: string;
  details?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface ModuleColumn {
  field: string;
  header: string;
  type?: 'text' | 'badge' | 'currency' | 'date' | 'rating' | 'image';
  sortable?: boolean;
}

export interface ModuleField {
  key: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'textarea' | 'date';
  options?: string[];
  required?: boolean;
  defaultValue?: unknown;
}

export interface ModuleConfig {
  title: string;
  subtitle: string;
  icon: string;
  breadcrumb: string;
  entityName: string;
  stats: {
    label: string;
    value: string | number;
    icon: string;
    change?: string;
    color: string;
  }[];
  columns: ModuleColumn[];
  fields: ModuleField[];
}
