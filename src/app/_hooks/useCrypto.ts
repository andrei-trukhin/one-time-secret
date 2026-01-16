import { useCallback } from 'react';
import { encrypt, decrypt } from '@/lib/crypto';

export const useCrypto = () => {
  const encryptMessage = useCallback(async (text: string, passphrase?: string) => {
    return await encrypt(text, passphrase);
  }, []);

  const decryptMessage = useCallback(async (encryptedData: string, keyHex: string, passphrase?: string, hash?: string) => {
    return await decrypt(encryptedData, keyHex, passphrase, hash);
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
    generateUriPart,
    parseUriPart,
  };
};
