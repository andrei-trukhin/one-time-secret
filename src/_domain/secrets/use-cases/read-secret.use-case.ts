import {Secret, SecretRepository} from '@/_domain/secrets';
import {SecretNotFoundError} from '@/_domain/errors';

export type ReadSecretResponse = Omit<Secret, 'id'>;

/**
 * Use case for reading a secret.
 */
export class ReadSecretUseCase {
    constructor(private readonly secretRepository: SecretRepository) {
    }

    /**
     * Executes the use case to find a secret by its key.
     * If the secret has "burnAfterRead" set to true, it will be deleted after being retrieved.
     *
     * @param key - The unique key of the secret to read.
     * @throws {SecretNotFoundError} If the secret with the given key does not exist.
     * @returns A promise that resolves to the secret details without the ID.
     */
    async execute(key: string): Promise<ReadSecretResponse> {
        // Atomically consume burn-after-read secrets to prevent concurrent readers
        // from both receiving the secret before either delete completes (TOCTOU).
        const burnSecret = await this.secretRepository.findByKeyAndDelete(key);
        const secret = burnSecret ?? await this.secretRepository.findByKey(key);

        if (!secret) {
            throw new SecretNotFoundError(key);
        }

        return {
            key: secret.key,
            type: secret.type,
            encryptedSecret: secret.encryptedSecret,
            expirationDate: secret.expirationDate,
            createdAt: secret.createdAt,
            burnAfterRead: secret.burnAfterRead,
        };
    }
}
