export type ExpirationValue = '1m' | '3m' | '1h' | '4h' | '1d' | '7d';

export interface ExpirationOption {
  value: ExpirationValue;
  label: string;
}

export interface SecretSettings {
  burnAfterReading: boolean;
  expiration: ExpirationValue;
}
