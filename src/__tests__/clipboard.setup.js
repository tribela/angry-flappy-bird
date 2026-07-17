import { vi } from 'vitest';

global.navigator.clipboard = {
  writeText: vi.fn(),
};

document.execCommand = vi.fn();
