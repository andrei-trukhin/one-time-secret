import { CreateSecretUseCase, CreateSecretRequest } from '../create-secret.use-case';
import { SecretRepository } from '../../repositories/secret.repository';
import { Secret } from '../../entities/secret.entity';

describe('CreateSecretUseCase', () => {
  let createSecretUseCase: CreateSecretUseCase;
  let mockSecretRepository: jest.Mocked<SecretRepository>;

  beforeEach(() => {
    mockSecretRepository = {
      save: jest.fn(),
      findById: jest.fn(),
      findByKey: jest.fn(),
      delete: jest.fn(),
    };
    createSecretUseCase = new CreateSecretUseCase(mockSecretRepository);
  });

  it('should create and save a secret successfully', async () => {
    const request: Required<CreateSecretRequest> = {
      key: 'test-key',
      type: 'plain-text',
      encryptedSecret: 'encrypted-stuff',
      expirationDate: new Date(),
      burnAfterRead: true,
    };

    const expectedSecret = Secret.create({
      ...request,
      createdAt: expect.any(Date),
    });

    mockSecretRepository.save.mockResolvedValue(expectedSecret);

    const result = await createSecretUseCase.execute(request);

    expect(result).toBe(expectedSecret);
    expect(mockSecretRepository.save).toHaveBeenCalledTimes(1);
    const savedSecret = mockSecretRepository.save.mock.calls[0][0];
    expect(savedSecret.key).toBe(request.key);
    expect(savedSecret.type).toBe(request.type);
    expect(savedSecret.encryptedSecret).toBe(request.encryptedSecret);
    expect(savedSecret.burnAfterRead).toBe(request.burnAfterRead);
  });

  it('should create a secret with default expiration date if not provided', async () => {
    const defaultMinutes = 120;
    createSecretUseCase = new CreateSecretUseCase(mockSecretRepository, defaultMinutes);

    const request: CreateSecretRequest = {
      key: 'test-key',
      type: 'plain-text',
      encryptedSecret: 'encrypted-stuff',
      burnAfterRead: true,
    };

    const now = Date.now();
    jest.spyOn(Date, 'now').mockReturnValue(now);

    const expectedExpiration = new Date(now + defaultMinutes * 60 * 1000);

    mockSecretRepository.save.mockImplementation(async (secret) => secret);

    const result = await createSecretUseCase.execute(request);

    expect(result.expirationDate.getTime()).toBe(expectedExpiration.getTime());
    expect(mockSecretRepository.save).toHaveBeenCalledTimes(1);

    jest.restoreAllMocks();
  });

  it('should throw an error if repository save fails', async () => {
    const request: CreateSecretRequest = {
      key: 'test-key',
      type: 'plain-text',
      encryptedSecret: 'encrypted-stuff',
      expirationDate: new Date(),
      burnAfterRead: true,
    };

    const error = new Error('Repository error');
    mockSecretRepository.save.mockRejectedValue(error);

    await expect(createSecretUseCase.execute(request)).rejects.toThrow('Repository error');
  });
});
