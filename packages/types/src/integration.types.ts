export type IntegrationProvider = 'garmin' | 'fitbit' | 'whoop' | 'oura' | 'strava' | 'polar';

export interface IntegrationConfig {
  provider: IntegrationProvider;
  clientId: string;
  clientSecret: string;
  scopes: string[];
  redirectUri: string;
}

export interface SyncResult {
  success: boolean;
  recordsProcessed: number;
  recordsFailed: number;
  errors: string[];
}

export interface WebhookPayload<T = unknown> {
  provider: IntegrationProvider;
  eventType: string;
  userId: string;
  timestamp: Date;
  data: T;
}
