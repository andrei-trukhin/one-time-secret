import { useCallback } from 'react';
import { encrypt, decrypt } from '@/lib/crypto';

export const useCrypto = () => {
  const encryptMessage = useCallback((text: string, passphrase?: string) => {
    return encrypt(text, passphrase);
  }, []);

  const decryptMessage = useCallback((encryptedData: string, keyHex: string, passphrase?: string) => {
    return decrypt(encryptedData, keyHex, passphrase);
  }, []);

  return {
    encrypt: encryptMessage,
    decrypt: decryptMessage,
  };
};
