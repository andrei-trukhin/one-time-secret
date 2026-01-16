import { encrypt, decrypt, generateUriPart } from '../crypto';

describe('crypto lib', () => {
  const secretText = 'Hello, this is a secret message!';
  const passphrase = 'my-secure-passphrase';

  it('should encrypt and decrypt a message without a passphrase', () => {
    const { encryptedMessage, key, hashedMessage } = encrypt(secretText);
    expect(encryptedMessage).toBeDefined();
    expect(key).toBeDefined();
    expect(hashedMessage).toBeDefined();
    expect(encryptedMessage).not.toBe(secretText);

    const decrypted = decrypt(encryptedMessage, key, undefined, hashedMessage);
    expect(decrypted).toBe(secretText);
  });

  it('should encrypt and decrypt a message with a passphrase', () => {
    const { encryptedMessage, key, hashedMessage } = encrypt(secretText, passphrase);
    expect(encryptedMessage).toBeDefined();
    expect(key).toBeDefined();
    expect(hashedMessage).toBeDefined();

    const decrypted = decrypt(encryptedMessage, key, passphrase, hashedMessage);
    expect(decrypted).toBe(secretText);
  });

  it('should fail to decrypt if hash does not match', () => {
    const { encryptedMessage, key } = encrypt(secretText);
    const wrongHash = 'wrong-hash';

    expect(() => decrypt(encryptedMessage, key, undefined, wrongHash)).toThrow('Hashed message mismatch');
  });

  it('should fail to decrypt with wrong key', () => {
    const { encryptedMessage } = encrypt(secretText);
    const wrongKey = Buffer.alloc(32, 0).toString('hex');

    expect(() => decrypt(encryptedMessage, wrongKey)).toThrow();
  });

  it('should fail to decrypt with wrong passphrase', () => {
    const { encryptedMessage, key } = encrypt(secretText, passphrase);
    const wrongPassphrase = 'wrong-passphrase';

    expect(() => decrypt(encryptedMessage, key, wrongPassphrase)).toThrow('Invalid passphrase or key');
  });

  it('should fail if encrypted message format is invalid', () => {
    const key = Buffer.alloc(32, 0).toString('hex');
    expect(() => decrypt('invalid-format', key)).toThrow('Invalid encrypted data format');
  });
  
  it('should produce different encrypted messages for the same text (using different IVs)', () => {
    const res1 = encrypt(secretText);
    const res2 = encrypt(secretText);
    
    expect(res1.encryptedMessage).not.toBe(res2.encryptedMessage);
    // Keys might also be different if no passphrase is used
    expect(res1.key).not.toBe(res2.key);
  });

});
