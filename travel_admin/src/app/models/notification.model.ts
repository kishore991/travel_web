export type NotificationSeverity = 'Critical' | 'High' | 'Normal' | 'Low';
export type NotificationStatus = 'Active' | 'Completed' | 'Archived';
export type NotificationType = 'booking' | 'payment' | 'alert' | 'vip';

export interface SystemNotification {
  id: string;
  title: string;
  category: string;
  type: NotificationType;
  description: string;
  date: string;
  timestamp?: string;
  status: NotificationStatus;
  unread: boolean;
  severity: NotificationSeverity;
  icon: string;
  color: string;
  target?: string;
}

export interface CreateNotificationDto {
  title: string;
  category: string;
  type: NotificationType;
  description: string;
  severity: NotificationSeverity;
  status?: NotificationStatus;
  target?: string;
  icon?: string;
  color?: string;
}

