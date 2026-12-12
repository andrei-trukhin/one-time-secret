import {Secret, SecretRepository} from '@/_domain/secrets';
import {SecretAlreadyExistsError} from '@/_domain/errors';

/**
 * In-memory implementation of the SecretRepository.
 * Useful for testing and development purposes.
 */
export class InMemorySecretRepository implements SecretRepository {
    private readonly secrets: Map<string, Secret> = new Map();

    constructor() {
        console.info('InMemorySecretRepository initialized');
    }

    /**
     * Saves a new secret to the in-memory map.
     * Generates a new ID for the secret.
     *
     * @param secret - The secret entity to be saved.
     * @throws {SecretAlreadyExistsError} If a secret with the same key already exists.
     * @returns A promise that resolves to the saved Secret entity.
     */
    async save(secret: Secret): Promise<Secret> {
        const existingByKey = await this.findByKey(secret.key);

        if (existingByKey) {
            throw new SecretAlreadyExistsError(secret.key);
        }

        const id = Math.random().toString(36).substring(2, 15);

        const secretToSave = Secret.create({
            id,
            key: secret.key,
            type: secret.type,
            encryptedSecret: secret.encryptedSecret,
            expirationDate: secret.expirationDate,
            createdAt: secret.createdAt,
            burnAfterRead: secret.burnAfterRead,
        });

        this.secrets.set(id, secretToSave);
        return secretToSave;
    }

    /**
     * Finds a secret by its unique identifier.
     *
     * @param id - The unique identifier of the secret.
     * @returns A promise that resolves to the Secret entity if found, or null otherwise.
     */
    async findById(id: string): Promise<Secret | null> {
        return this.secrets.get(id) || null;
    }

    /**
     * Finds a secret by its unique key.
     *
     * @param key - The unique key of the secret.
     * @returns A promise that resolves to the Secret entity if found, or null otherwise.
     */
    async findByKey(key: string): Promise<Secret | null> {
        for (const secret of this.secrets.values()) {
            if (secret.key === key) {
                return secret;
            }
        }
        return null;
    }

    async findByKeyAndDelete(key: string): Promise<Secret | null> {
        for (const [id, secret] of this.secrets.entries()) {
            if (secret.key === key && secret.burnAfterRead) {
                this.secrets.delete(id);
                return secret;
            }
        }
        return null;
    }

    /**
     * Deletes a secret from the in-memory map.
     *
     * @param id - The unique identifier of the secret to delete.
     * @returns A promise that resolves when the secret is deleted.
     */
    async delete(id: string): Promise<void> {
        this.secrets.delete(id);
    }
}
