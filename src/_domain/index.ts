// Infrastructure implementation for injection
import {CreateSecretUseCase, ReadSecretUseCase, SecretRepository} from "@/_domain/secrets";
import {InMemorySecretRepository} from "@/_infrastructure/secrets/repositories/in-memory-secret.repository";

const secretRepository: SecretRepository = new InMemorySecretRepository();

// Exporting instantiated use-cases with dependency injection
export const createSecretUseCase = new CreateSecretUseCase(secretRepository);
export const readSecretUseCase = new ReadSecretUseCase(secretRepository);