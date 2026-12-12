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
    return { path: uniqueKey, hash: encryptedData.key };
  }, []);

  const parseUriPart = useCallback((pathPart: string, hash: string) => {
    return { uniqueKey: pathPart, key: hash };
  }, []);

  return {
    encrypt: encryptMessage,
    decrypt: decryptMessage,
    generateRandomKey,
    generateUriPart,
    parseUriPart,
  };
};
