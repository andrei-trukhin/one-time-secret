import crypto from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const SALT_LENGTH = 16;
const KEY_LENGTH = 32;
const ITERATIONS = 100000;

interface EncryptedData {
  encryptedMessage: string;
  key: string;
  hashedMessage: string;
}

/**
 * Generates a SHA-256 hash of a string.
 * @param text The text to hash.
 * @returns The hex-encoded hash.
 */
function hash(text: string): string {
  return crypto.createHash('sha256').update(text).digest('hex');
}

/**
 * Encrypts a string using AES-256-GCM.
 * @param text The text to encrypt.
 * @param passphrase Optional passphrase for additional security.
 * @returns An object containing the hex-encoded encrypted message, the hex-encoded key, and the hash of the encrypted message.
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
    hashedMessage: hash(encryptedMessage),
  };
}

/**
 * Generates a URI part for the encrypted message.
 * @param uniqueKey - The unique key to use in the URI part.
 * @param encryptedData The encrypted data object.
 * @returns A string to be used as a URI part.
 */
export function generateUriPart(uniqueKey: string, encryptedData: EncryptedData): string {
  return `${uniqueKey}#${encryptedData.encryptedMessage}`;
}

/**
 * Decrypts a string using AES-256-GCM.
 * @param encryptedData The hex-encoded encrypted message (iv:salt:authTag:encryptedMessage).
 * @param keyHex The hex-encoded key used for encryption.
 * @param passphrase Optional passphrase if it was used during encryption.
 * @param hashedMessage Optional hash of the encrypted message to verify integrity.
 * @returns The decrypted string.
 */
export function decrypt(encryptedData: string, keyHex: string, passphrase?: string, hashedMessage?: string): string {
  if (hashedMessage && hash(encryptedData) !== hashedMessage) {
    throw new Error('Hashed message mismatch');
  }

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
