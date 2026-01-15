import {Secret, SecretRepository} from '@/_domain/secrets';
import {SecretAlreadyExistsError} from '@/_domain/errors';

/**
 * In-memory implementation of the SecretRepository.
 * Useful for testing and development purposes.
 */
export class InMemorySecretRepository implements SecretRepository {
    private secrets: Map<string, Secret> = new Map();

    /**
     * Saves a secret to the in-memory map.
     * If the secret doesn't have an id, one is generated.
     *
     * @param secret - The secret entity to be saved.
     * @throws {SecretAlreadyExistsError} If a secret with the same key already exists and it's a new secret.
     * @returns A promise that resolves to the saved Secret entity.
     */
    async save(secret: Secret): Promise<Secret> {
        const existingByKey = await this.findByKey(secret.key);

        // If it's a new secret (no id) or a different secret with the same key
        if (existingByKey && (!secret.id || existingByKey.id !== secret.id)) {
            throw new SecretAlreadyExistsError(secret.key);
        }

        let id = secret.id;
        if (!id) {
            id = Math.random().toString(36).substring(2, 15);
        }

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
