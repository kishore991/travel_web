export interface TableColumn<T = Record<string, unknown>> {
  field: string;
  header: string;
  sortable?: boolean;
  width?: string;
  type?: 'text' | 'badge' | 'currency' | 'date' | 'rating' | 'image' | 'avatar' | 'icon' | 'mediaText' | 'user' | 'code' | 'custom';
  imageField?: string;
  subField?: string;
  badgeSeverity?: (value: unknown, item?: unknown) => 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';
  format?: (value: unknown, item?: unknown) => string;
  styleClass?: string;
  headerStyleClass?: string;
  align?: 'left' | 'center' | 'right';
}
