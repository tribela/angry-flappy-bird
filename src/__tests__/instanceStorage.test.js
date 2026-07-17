import { describe, it, expect, beforeEach, vi } from 'vitest';
import { InstanceStorage } from '../instanceStorage.js';

describe('InstanceStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('Constructor with no localStorage value → get() returns null', () => {
    const storage = new InstanceStorage();
    expect(storage.get()).toBe(null);
  });

  it('set("mastodon.social") then get() → returns "mastodon.social"', () => {
    const storage = new InstanceStorage();
    storage.set('mastodon.social');
    expect(storage.get()).toBe('mastodon.social');
  });

  it('set() with localStorage throw → no error thrown', () => {
    const setItemSpy = vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new Error('localStorage not available');
    });

    const storage = new InstanceStorage();
    expect(() => storage.set('mastodon.social')).not.toThrow();

    setItemSpy.mockRestore();
  });

  it('get() with localStorage throw → returns null, no error thrown', () => {
    const getItemSpy = vi.spyOn(localStorage, 'getItem').mockImplementation(() => {
      throw new Error('localStorage not available');
    });

    const storage = new InstanceStorage();
    expect(() => storage.get()).not.toThrow();
    expect(storage.get()).toBe(null);

    getItemSpy.mockRestore();
  });
});
