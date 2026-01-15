import { InMemorySecretRepository } from '../in-memory-secret.repository';
import { Secret } from '../../../../_domain/secrets/entities/secret.entity';
import { SecretAlreadyExistsError } from '../../../../_domain/errors/secret-already-exists.error';

describe('InMemorySecretRepository', () => {
  let repository: InMemorySecretRepository;

  beforeEach(() => {
    repository = new InMemorySecretRepository();
  });

  const createTestSecret = (overrides: any = {}) => {
    return Secret.create({
      key: 'test-key',
      type: 'plain-text',
      encryptedSecret: 'encrypted-stuff',
      expirationDate: new Date(Date.now() + 10000),
      createdAt: new Date(),
      burnAfterRead: false,
      ...overrides,
    });
  };

  it('should save and find a secret by ID', async () => {
    const secret = createTestSecret();
    const savedSecret = await repository.save(secret);

    expect(savedSecret.id).toBeDefined();
    expect(savedSecret.id.length).toBeGreaterThan(0);

    const foundSecret = await repository.findById(savedSecret.id);
    expect(foundSecret).toBeDefined();
    expect(foundSecret?.key).toBe(secret.key);
  });

  it('should find a secret by key', async () => {
    const secret = createTestSecret({ key: 'unique-key' });
    await repository.save(secret);

    const foundSecret = await repository.findByKey('unique-key');
    expect(foundSecret).toBeDefined();
    expect(foundSecret?.key).toBe('unique-key');
  });

  it('should return null if secret not found by ID', async () => {
    const foundSecret = await repository.findById('non-existent');
    expect(foundSecret).toBeNull();
  });

  it('should return null if secret not found by key', async () => {
    const foundSecret = await repository.findByKey('non-existent-key');
    expect(foundSecret).toBeNull();
  });

  it('should throw SecretAlreadyExistsError when saving a secret with an existing key', async () => {
    const secret1 = createTestSecret({ key: 'duplicate-key' });
    await repository.save(secret1);

    const secret2 = createTestSecret({ key: 'duplicate-key' });
    await expect(repository.save(secret2)).rejects.toThrow(SecretAlreadyExistsError);
  });

  it('should update an existing secret if it has the same ID', async () => {
    const secret = createTestSecret({ key: 'original-key' });
    const savedSecret = await repository.save(secret);

    const updatedSecret = Secret.create({
      id: savedSecret.id,
      key: 'updated-key',
      type: 'json-object',
      encryptedSecret: 'new-encrypted-stuff',
      expirationDate: new Date(),
      createdAt: new Date(),
      burnAfterRead: true,
    });

    await repository.save(updatedSecret);

    const foundById = await repository.findById(savedSecret.id);
    expect(foundById?.key).toBe('updated-key');
    expect(foundById?.type).toBe('json-object');

    // Should be able to find it by new key
    const foundByKey = await repository.findByKey('updated-key');
    expect(foundByKey?.id).toBe(savedSecret.id);
  });

  it('should delete a secret by ID', async () => {
    const secret = createTestSecret();
    const savedSecret = await repository.save(secret);

    await repository.delete(savedSecret.id);

    const foundSecret = await repository.findById(savedSecret.id);
    expect(foundSecret).toBeNull();
  });
});
