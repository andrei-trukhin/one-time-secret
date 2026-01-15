import {SecretRepository} from './repositories/secret.repository';
import {CreateSecretUseCase} from './use-cases/create-secret.use-case';
import {ReadSecretUseCase} from './use-cases/read-secret.use-case';
import {InMemorySecretRepository} from '@/_infrastructure/secrets/repositories/in-memory-secret.repository';

// Exporting domain classes and interfaces
export * from './entities/secret.entity';
export * from './repositories/secret.repository';
export * from './use-cases/create-secret.use-case';
export * from './use-cases/read-secret.use-case';

// Infrastructure implementation for injection
const secretRepository: SecretRepository = new InMemorySecretRepository();

// Exporting instantiated use-cases with dependency injection
export const createSecretUseCase = new CreateSecretUseCase(secretRepository);
export const readSecretUseCase = new ReadSecretUseCase(secretRepository);
