import { useCallback } from 'react';
import { encrypt, decrypt, generateRandomString } from '@/lib/crypto';

export const useCrypto = () => {
  const encryptMessage = useCallback(async (text: string, passphrase?: string) => {
    return await encrypt(text, passphrase);
  }, []);

  const decryptMessage = useCallback(async (encryptedData: string, keyHex: string, passphrase?: string) => {
    return await decrypt(encryptedData, keyHex, passphrase);
  }, []);

  const generateRandomKey = useCallback((length?: number) => {
    return generateRandomString(length);
  }, []);

  const generateUriPart = useCallback((uniqueKey: string, encryptedData: {encryptedMessage: string, key: string}) => {
    return `${uniqueKey}:${encryptedData.key}`;
  }, []);

  const parseUriPart = useCallback((uriPart: string) => {
    const [uniqueKey, key] = uriPart.split(':');
    return { uniqueKey, key };
  }, []);

  return {
    encrypt: encryptMessage,
    decrypt: decryptMessage,
    generateRandomKey,
    generateUriPart,
    parseUriPart,
  };
};
