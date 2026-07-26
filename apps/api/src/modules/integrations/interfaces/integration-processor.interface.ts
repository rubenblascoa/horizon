export interface HealthSnapshot {
  timestamp: Date;
  source: string;
  metrics: {
    heartRate?: number;
    steps?: number;
    sleepDuration?: number;
    caloriesBurned?: number;
    [key: string]: any;
  };
}

export interface Integration {
  id: string;
  userId: string;
  provider: string; // 'garmin', 'fitbit', etc.
  accessToken: string;
  refreshToken?: string;
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
  lastSyncAt?: Date;
}

export interface IntegrationProcessor {
  sync(integration: Integration): Promise<HealthSnapshot[]>;
}
