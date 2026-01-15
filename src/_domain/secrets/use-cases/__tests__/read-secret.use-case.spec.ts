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

  it('should delete secret after reading if burnAfterRead is true', async () => {
    const secret = Secret.create({ ...sampleSecretProps, burnAfterRead: true });
    mockSecretRepository.findByKey.mockResolvedValue(secret);

    await readSecretUseCase.execute('key-1');

    expect(mockSecretRepository.delete).toHaveBeenCalledWith('id-1');
  });

  it('should throw SecretNotFoundError if secret is not found', async () => {
    mockSecretRepository.findByKey.mockResolvedValue(null);

    await expect(readSecretUseCase.execute('non-existent')).rejects.toThrow(SecretNotFoundError);
  });
});
