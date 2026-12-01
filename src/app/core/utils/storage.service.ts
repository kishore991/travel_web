import { Injectable } from '@angular/core';
import CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly secretKey = 'VoyageCraft_Secret_Key_@2026';

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  getItem<T>(key: string): T | null {
    if (!this.isBrowser()) return null;
    try {
      const storedItem = localStorage.getItem(key);
      if (!storedItem) return null;

      try {
        const bytes = CryptoJS.AES.decrypt(storedItem, this.secretKey);
        const decrypted = bytes.toString(CryptoJS.enc.Utf8);
        if (decrypted) {
          try {
            return JSON.parse(decrypted) as T;
          } catch {
            return decrypted as unknown as T;
          }
        }
      } catch {
      }

      try {
        return JSON.parse(storedItem) as T;
      } catch {
        return storedItem as unknown as T;
      }
    } catch {
      return null;
    }
  }

  setItem<T>(key: string, value: T): void {
    if (!this.isBrowser()) return;
    try {
      const serialized = typeof value === 'string' ? value : JSON.stringify(value);
      const encrypted = CryptoJS.AES.encrypt(serialized, this.secretKey).toString();
      localStorage.setItem(key, encrypted);
    } catch (e) {
      console.error(`Error saving to localStorage key "${key}"`, e);
    }
  }

  removeItem(key: string): void {
    if (!this.isBrowser()) return;
    localStorage.removeItem(key);
  }

  clear(): void {
    if (!this.isBrowser()) return;
    localStorage.clear();
  }
}
