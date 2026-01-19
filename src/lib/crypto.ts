import * as crypto from 'node:crypto';
import { promisify } from 'node:util';

const pbkdf2 = promisify(crypto.pbkdf2);

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const SALT_LENGTH = 16;
const KEY_LENGTH = 32;
const ITERATIONS = 100000;

const ARGON2_PARAMS = {
  parallelism: 1,
  tagLength: 32,
  memory: 65536,
  passes: 3,
};

interface EncryptedData {
  encryptedMessage: string;
  key: string;
}

/**
 * Generates a random string for use as a unique key.
 * @param length The length of the random string in bytes.
 * @returns A hex-encoded random string.
 */
export function generateRandomString(length: number = 16): string {
  return crypto.randomBytes(length).toString('hex');
}

/**
 * Generates a secure hash of a string using Argon2.
 * @param text The text to hash.
 * @param nonce Optional nonce. If not provided, a random one will be generated.
 * @returns The argon2-encoded hash in format nonce:hash.
 */
function hash(text: string, nonce?: Buffer): string {
  const finalNonce = nonce || crypto.randomBytes(16);
  const derivedKey = crypto.argon2Sync('argon2id', {
    message: text,
    nonce: finalNonce,
    ...ARGON2_PARAMS,
  });
  return `${finalNonce.toString('hex')}:${derivedKey.toString('hex')}`;
}

/**
 * Encrypts a string using AES-256-GCM.
 * @param text The text to encrypt.
 * @param passphrase Optional passphrase for additional security.
 * @returns An object containing the hex-encoded encrypted message and the hex-encoded key.
 */
export async function encrypt(text: string, passphrase?: string): Promise<EncryptedData> {
  const iv = crypto.randomBytes(IV_LENGTH);
  const salt = crypto.randomBytes(SALT_LENGTH);
  const masterKey = crypto.randomBytes(KEY_LENGTH);
  let encryptionKey: Buffer;

  if (passphrase) {
    encryptionKey = await pbkdf2(passphrase, masterKey, ITERATIONS, KEY_LENGTH, 'sha512');
  } else {
    encryptionKey = masterKey;
  }

  const cipher = crypto.createCipheriv(ALGORITHM, encryptionKey, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');

  // The output format: iv:salt:authTag:encryptedMessage
  // We need to return the masterKey used as well
  const encryptedMessage = `${iv.toString('hex')}:${salt.toString('hex')}:${authTag}:${encrypted}`;
  
  return {
    encryptedMessage,
    key: masterKey.toString('hex'),
  };
}

/**
 * Decrypts a string using AES-256-GCM.
 * @param encryptedData The hex-encoded encrypted message (iv:salt:authTag:encryptedMessage).
 * @param keyHex The hex-encoded key used for encryption.
 * @param passphrase Optional passphrase if it was used during encryption.
 * @returns The decrypted string.
 */
export async function decrypt(encryptedData: string, keyHex: string, passphrase?: string): Promise<string> {
  const [ivHex, saltHex, authTagHex, encrypted] = encryptedData.split(':');
  
  if (!ivHex || !saltHex || !authTagHex || !encrypted) {
    throw new Error('Invalid encrypted data format');
  }

  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  const masterKey = Buffer.from(keyHex, 'hex');
  let encryptionKey: Buffer;

  if (passphrase) {
    encryptionKey = await pbkdf2(passphrase, masterKey, ITERATIONS, KEY_LENGTH, 'sha512');
  } else {
    encryptionKey = masterKey;
  }

  const decipher = crypto.createDecipheriv(ALGORITHM, encryptionKey, iv);
  decipher.setAuthTag(authTag);
  
  try {
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (error) {
    if (passphrase) {
      throw new Error('Invalid passphrase or key');
    }
    throw error;
  }
}
