jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useCallback: (fn: any) => fn,
}));

const renderHook = (callback: () => any) => {
  return { result: { current: callback() } };
};
import { useCrypto } from '../useCrypto';

// Mock the crypto lib if necessary, but here we can just test the hook's integration
describe('useCrypto hook', () => {
  it('should provide encrypt and decrypt functions', () => {
    const { result } = renderHook(() => useCrypto());
    
    expect(typeof result.current.encrypt).toBe('function');
    expect(typeof result.current.decrypt).toBe('function');
  });

  it('should encrypt and decrypt correctly', () => {
    const { result } = renderHook(() => useCrypto());
    const message = 'Hook test message';
    
    const { encryptedMessage, key } = result.current.encrypt(message);
    expect(encryptedMessage).toBeDefined();
    
    const decrypted = result.current.decrypt(encryptedMessage, key);
    expect(decrypted).toBe(message);
  });
});
