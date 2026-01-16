import { useCallback } from 'react';
import { encrypt, decrypt } from '@/lib/crypto';

export const useCrypto = () => {
  const encryptMessage = useCallback((text: string, passphrase?: string) => {
    return encrypt(text, passphrase);
  }, []);

  const decryptMessage = useCallback((encryptedData: string, keyHex: string, passphrase?: string) => {
    return decrypt(encryptedData, keyHex, passphrase);
  }, []);

  const generateUriPart = useCallback((uniqueKey: string, encryptedData: {encryptedMessage: string}) => {
    return `${uniqueKey}#${encryptedData.encryptedMessage}`;
  }, []);

  return {
    encrypt: encryptMessage,
    decrypt: decryptMessage,
    generateUriPart,
  };
};
