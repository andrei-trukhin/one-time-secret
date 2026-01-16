import {Secret, SecretRepository, SecretType} from '@/_domain/secrets';

export interface CreateSecretRequest {
  key: string;
  type: SecretType;
  encryptedSecret: string;
  expirationDate?: Date;
  burnAfterRead: boolean;
}

/**
 * Use case for creating a new secret.
 */
export class CreateSecretUseCase {
  constructor(
      private readonly secretRepository: SecretRepository,
      private readonly defaultExpirationInMinutes: number = 60
  ) {
  }

  /**
   * Executes the use case to create and save a new secret.
   *
   * @param request - The request object containing secret details.
   * @throws {SecretAlreadyExistsError} If a secret with the same key already exists (via repository).
   * @returns A promise that resolves to the created Secret entity.
   */
  async execute(request: CreateSecretRequest): Promise<Secret> {
    const expirationDate = request.expirationDate ??
        new Date(Date.now() + this.defaultExpirationInMinutes * 60 * 1000);

    const secret = Secret.create({
      key: request.key,
      type: request.type,
      encryptedSecret: request.encryptedSecret,
      expirationDate: expirationDate,
      burnAfterRead: request.burnAfterRead,
      createdAt: new Date(),
    });

    return this.secretRepository.save(secret);
  }
}
