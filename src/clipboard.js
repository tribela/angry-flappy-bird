/**
 * Writes text to the clipboard using the Clipboard API or document.execCommand fallback.
 * @param {string} text - The text to copy to clipboard
 * @returns {Promise<void>} Resolves on success, rejects on failure
 */
export async function writeClipboard(text) {
  // Priority 1: Use navigator.clipboard.writeText if available
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }

  // Priority 2: Fallback to document.execCommand
  if (document.execCommand) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();

    const success = document.execCommand('copy');

    document.body.removeChild(textarea);

    if (success) {
      return Promise.resolve();
    } else {
      return Promise.reject(new Error('Copy failed'));
    }
  }

  // Priority 3: Neither API available
  return Promise.reject(new Error('Clipboard API not available'));
}
