export class SecretNotFoundError extends Error {
  constructor(key: string) {
    super(`Secret with key "${key}" not found`);
    this.name = 'SecretNotFoundError';
  }
}
