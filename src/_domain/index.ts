// Infrastructure implementation for injection
import {CreateSecretUseCase, ReadSecretUseCase, SecretRepository} from "@/_domain/secrets";
import {InMemorySecretRepository} from "@/_infrastructure/secrets/repositories/in-memory-secret.repository";
import {MongoSecretRepository} from "@/_infrastructure/secrets/repositories/mongo-secret.repository";
import clientPromise from "@/_infrastructure/database/mongodb";

const useMongo = process.env.NODE_ENV !== 'test';
const secretRepository: SecretRepository = useMongo 
    ? new MongoSecretRepository(clientPromise)
    : new InMemorySecretRepository();

// Exporting instantiated use-cases with dependency injection
export const createSecretUseCase = new CreateSecretUseCase(secretRepository);
export const readSecretUseCase = new ReadSecretUseCase(secretRepository);