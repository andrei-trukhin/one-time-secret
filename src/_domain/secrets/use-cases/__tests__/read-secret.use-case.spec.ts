import { ReadSecretUseCase } from '../read-secret.use-case';
import { SecretRepository } from '../../repositories/secret.repository';
import { Secret } from '../../entities/secret.entity';
import { SecretNotFoundError } from '../../../errors/secret-not-found.error';

describe('ReadSecretUseCase', () => {
  let readSecretUseCase: ReadSecretUseCase;
  let mockSecretRepository: jest.Mocked<SecretRepository>;

  beforeEach(() => {
    mockSecretRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByKey: jest.fn(),
      findByKeyAndDelete: jest.fn(),
      delete: jest.fn(),
    };
    readSecretUseCase = new ReadSecretUseCase(mockSecretRepository);
  });

  const sampleSecretProps = {
    id: 'id-1',
    key: 'key-1',
    type: 'plain-text' as const,
    encryptedSecret: 'encrypted',
    expirationDate: new Date(),
    createdAt: new Date(),
    burnAfterRead: false,
  };

  it('should return secret details without id when found', async () => {
    const secret = Secret.create(sampleSecretProps);
    mockSecretRepository.findByKeyAndDelete.mockResolvedValue(null);
    mockSecretRepository.findByKey.mockResolvedValue(secret);

    const result = await readSecretUseCase.execute('key-1');

    expect(result).toEqual({
      key: secret.key,
      type: secret.type,
      encryptedSecret: secret.encryptedSecret,
      expirationDate: secret.expirationDate,
      createdAt: secret.createdAt,
      burnAfterRead: secret.burnAfterRead,
    });
    expect(result).not.toHaveProperty('id');
    expect(mockSecretRepository.delete).not.toHaveBeenCalled();
  });

  it('should atomically consume burn-after-read secret via findByKeyAndDelete', async () => {
    const secret = Secret.create({ ...sampleSecretProps, burnAfterRead: true });
    mockSecretRepository.findByKeyAndDelete.mockResolvedValue(secret);

    const result = await readSecretUseCase.execute('key-1');

    expect(mockSecretRepository.findByKeyAndDelete).toHaveBeenCalledWith('key-1');
    expect(mockSecretRepository.findByKey).not.toHaveBeenCalled();
    expect(mockSecretRepository.delete).not.toHaveBeenCalled();
    expect(result.burnAfterRead).toBe(true);
  });

  it('should throw SecretNotFoundError when findByKeyAndDelete and findByKey both return null', async () => {
    mockSecretRepository.findByKeyAndDelete.mockResolvedValue(null);
    mockSecretRepository.findByKey.mockResolvedValue(null);

    await expect(readSecretUseCase.execute('non-existent')).rejects.toThrow(SecretNotFoundError);
  });

  it('should throw SecretNotFoundError when burn-after-read secret was already consumed by a concurrent request', async () => {
    // Simulates: findByKeyAndDelete returns null (concurrent request won the race)
    // and findByKey also returns null (document was deleted)
    mockSecretRepository.findByKeyAndDelete.mockResolvedValue(null);
    mockSecretRepository.findByKey.mockResolvedValue(null);

    await expect(readSecretUseCase.execute('key-1')).rejects.toThrow(SecretNotFoundError);
  });
});
