import crypto from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const SALT_LENGTH = 16;
const KEY_LENGTH = 32;
const ITERATIONS = 100000;

interface EncryptedData {
  encryptedMessage: string;
  key: string;
}

/**
 * Encrypts a string using AES-256-GCM.
 * @param text The text to encrypt.
 * @param passphrase Optional passphrase for additional security.
 * @returns An object containing the hex-encoded encrypted message and the hex-encoded key.
 */
export function encrypt(text: string, passphrase?: string): EncryptedData {
  const iv = crypto.randomBytes(IV_LENGTH);
  const salt = crypto.randomBytes(SALT_LENGTH);
  let key: Buffer;

  if (passphrase) {
    key = crypto.pbkdf2Sync(passphrase, salt, ITERATIONS, KEY_LENGTH, 'sha512');
  } else {
    key = crypto.randomBytes(KEY_LENGTH);
  }

  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');

  // The output format: iv:salt:authTag:encryptedMessage
  // We need to return the key used as well
  const encryptedMessage = `${iv.toString('hex')}:${salt.toString('hex')}:${authTag}:${encrypted}`;
  
  return {
    encryptedMessage,
    key: key.toString('hex'),
  };
}

/**
 * Decrypts a string using AES-256-GCM.
 * @param encryptedData The hex-encoded encrypted message (iv:salt:authTag:encryptedMessage).
 * @param keyHex The hex-encoded key used for encryption.
 * @param passphrase Optional passphrase if it was used during encryption.
 * @returns The decrypted string.
 */
export function decrypt(encryptedData: string, keyHex: string, passphrase?: string): string {
  const [ivHex, saltHex, authTagHex, encrypted] = encryptedData.split(':');
  
  if (!ivHex || !saltHex || !authTagHex || !encrypted) {
    throw new Error('Invalid encrypted data format');
  }

  const iv = Buffer.from(ivHex, 'hex');
  const salt = Buffer.from(saltHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  let key = Buffer.from(keyHex, 'hex');

  if (passphrase) {
    // Verify that the key provided matches the one derived from passphrase and salt
    const derivedKey = crypto.pbkdf2Sync(passphrase, salt, ITERATIONS, KEY_LENGTH, 'sha512');
    if (derivedKey.toString('hex') !== keyHex) {
      throw new Error('Invalid passphrase or key');
    }
    key = derivedKey;
  }

  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);
  
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
}
