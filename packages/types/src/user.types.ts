export interface UserProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSettings {
  userId: string;
  notificationsEnabled: boolean;
  weeklyReportEnabled: boolean;
  anomaliesAlertsEnabled: boolean;
  theme: 'light' | 'dark' | 'system';
}
