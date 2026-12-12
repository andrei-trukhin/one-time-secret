import { Secret } from '@/_domain/secrets';

/**
 * Interface for Secret Repository to manage Secret persistence.
 */
export interface SecretRepository {
  /**
   * Creates a new secret in the repository.
   *
   * @param secret - The secret entity to be created.
   * @throws {SecretAlreadyExistsError} If a secret with the same key already exists.
   * @returns A promise that resolves to the created Secret entity with an assigned ID.
   */
  save(secret: Secret): Promise<Secret>;

  /**
   * Finds a secret by its unique identifier.
   *
   * @param id - The unique identifier of the secret.
   * @returns A promise that resolves to the Secret entity if found, or null otherwise.
   */
  findById(id: string): Promise<Secret | null>;

  /**
   * Finds a secret by its unique key.
   *
   * @param key - The unique key of the secret.
   * @returns A promise that resolves to the Secret entity if found, or null otherwise.
   */
  findByKey(key: string): Promise<Secret | null>;

  /**
   * Atomically finds a burn-after-read secret by key and deletes it in a single operation.
   * Returns the secret if it existed and had burnAfterRead=true, null otherwise.
   * This prevents TOCTOU races where concurrent readers both obtain the secret.
   *
   * @param key - The unique key of the secret.
   * @returns A promise that resolves to the Secret entity if found and deleted, or null otherwise.
   */
  findByKeyAndDelete(key: string): Promise<Secret | null>;

  /**
   * Deletes a secret from the repository by its unique identifier.
   *
   * @param id - The unique identifier of the secret to delete.
   * @returns A promise that resolves when the secret is deleted.
   */
  delete(id: string): Promise<void>;
}
