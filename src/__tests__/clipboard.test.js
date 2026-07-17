import { describe, it, expect, beforeEach, vi } from 'vitest';
import { writeClipboard } from '../clipboard.js';

describe('writeClipboard', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('with navigator.clipboard.writeText mock → calls writeText with text, returns resolved promise', async () => {
    const writeTextSpy = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);

    const result = writeClipboard('hello world');

    await expect(result).resolves.toBeUndefined();
    expect(writeTextSpy).toHaveBeenCalledWith('hello world');

    writeTextSpy.mockRestore();
  });

  it('without navigator.clipboard but with document.execCommand mock → creates textarea, selects, copies, removes, returns resolved promise', async () => {
    delete navigator.clipboard;
    const execCommandSpy = vi.spyOn(document, 'execCommand').mockReturnValue(true);

    const result = writeClipboard('fallback text');

    await expect(result).resolves.toBeUndefined();
    expect(execCommandSpy).toHaveBeenCalledWith('copy');

    execCommandSpy.mockRestore();
  });

  it('with neither API available → returns rejected promise', async () => {
    delete navigator.clipboard;
    vi.spyOn(document, 'execCommand').mockReturnValue(false);

    const result = writeClipboard('should fail');

    await expect(result).rejects.toThrow();
  });
});
