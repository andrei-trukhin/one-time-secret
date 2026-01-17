export type SecretValue = string | Record<string, string>;

export interface SecretData {
  secret: SecretValue;
  passphrase?: string;
}
