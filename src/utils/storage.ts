import * as SecureStore from 'expo-secure-store';

export const storage = {
  set(key: string, value: string | number | boolean) {
    try {
      SecureStore.setItem(key, JSON.stringify(value));
    } catch {}
  },
  getString(key: string): string | undefined {
    try {
      const v = SecureStore.getItem(key);
      return v ? JSON.parse(v) : undefined;
    } catch {
      return undefined;
    }
  },
  getNumber(key: string): number | undefined {
    try {
      const v = SecureStore.getItem(key);
      return v != null ? JSON.parse(v) : undefined;
    } catch {
      return undefined;
    }
  },
  getBoolean(key: string): boolean | undefined {
    try {
      const v = SecureStore.getItem(key);
      return v != null ? JSON.parse(v) : undefined;
    } catch {
      return undefined;
    }
  },
  delete(key: string) {
    try {
      SecureStore.deleteItemAsync(key);
    } catch {}
  },
};
