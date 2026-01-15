export class SecretAlreadyExistsError extends Error {
  constructor(key: string) {
    super(`Secret with key "${key}" already exists.`);
    this.name = 'SecretAlreadyExistsError';
  }
}
