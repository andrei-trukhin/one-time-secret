import {decrypt, encrypt, generateRandomString} from '../crypto';

describe('crypto lib', () => {
  const secretText = 'Hello, this is a secret message!';
  const passphrase = 'my-secure-passphrase';

  it('should encrypt and decrypt a message without a passphrase', async () => {
    const { encryptedMessage, key } = await encrypt(secretText);
    expect(encryptedMessage).toBeDefined();
    expect(key).toBeDefined();
    expect(encryptedMessage).not.toBe(secretText);

    const decrypted = await decrypt(encryptedMessage, key);
    expect(decrypted).toBe(secretText);
  });

  it('should encrypt and decrypt a message with a passphrase', async () => {
    const { encryptedMessage, key } = await encrypt(secretText, passphrase);
    expect(encryptedMessage).toBeDefined();
    expect(key).toBeDefined();

    const decrypted = await decrypt(encryptedMessage, key, passphrase);
    expect(decrypted).toBe(secretText);
  });

  it('should generate a random string', () => {
    const str1 = generateRandomString();
    const str2 = generateRandomString();
    expect(str1).toBeDefined();
    expect(str2).toBeDefined();
    expect(str1.length).toBe(32); // 16 bytes * 2 hex chars
    expect(str1).not.toBe(str2);
  });

  it('should fail to decrypt with wrong key', async () => {
    const { encryptedMessage } = await encrypt(secretText);
    const wrongKey = Buffer.alloc(32, 0).toString('hex');

    await expect(decrypt(encryptedMessage, wrongKey)).rejects.toThrow();
  });

  it('should fail to decrypt with wrong passphrase', async () => {
    const { encryptedMessage, key } = await encrypt(secretText, passphrase);
    const wrongPassphrase = 'wrong-passphrase';

    await expect(decrypt(encryptedMessage, key, wrongPassphrase)).rejects.toThrow('Invalid passphrase or key');
  });

  it('should fail if encrypted message format is invalid', async () => {
    const key = Buffer.alloc(32, 0).toString('hex');
    await expect(decrypt('invalid-format', key)).rejects.toThrow('Invalid encrypted data format');
  });
  
  it('should produce different encrypted messages for the same text (using different IVs)', async () => {
    const res1 = await encrypt(secretText);
    const res2 = await encrypt(secretText);
    
    expect(res1.encryptedMessage).not.toBe(res2.encryptedMessage);
    // Keys might also be different if no passphrase is used
    expect(res1.key).not.toBe(res2.key);
  });

});
