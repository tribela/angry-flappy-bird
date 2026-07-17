import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ShareModal } from '../shareModal.js';

function insertDialogHTML() {
  document.body.innerHTML = `
    <dialog id="share-dialog">
      <div class="share-modal">
        <div class="share-title-row">
          <h2 class="share-title">공유하기</h2>
          <button class="share-close">×</button>
        </div>
        <div class="share-top-row">
          <input type="text" class="instance-input" placeholder="mastodon.social" />
          <button class="share-button mastodon-button">마스토돈/미스키</button>
        </div>
        <div class="share-bottom-row">
          <button class="share-button copy-button">텍스트 복사</button>
          <button class="share-button x-button">\u{1D54F}</button>
        </div>
      </div>
    </dialog>
  `;
}

// jsdom lacks showModal/close on HTMLDialogElement
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
}

describe('ShareModal', () => {
  beforeEach(() => {
    insertDialogHTML();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('Constructor', () => {
    it('finds the dialog element', () => {
      const shareModal = new ShareModal();
      expect(shareModal.dialog).toBeDefined();
      expect(shareModal.dialog.tagName).toBe('DIALOG');
    });

    it('finds all button elements and instance input', () => {
      const shareModal = new ShareModal();
      expect(shareModal.xButton).toBeDefined();
      expect(shareModal.mastodonButton).toBeDefined();
      expect(shareModal.copyButton).toBeDefined();
      expect(shareModal.closeButton).toBeDefined();
      expect(shareModal.instanceInput).toBeDefined();
    });
  });

  describe('show()', () => {
    it('opens the dialog', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      expect(shareModal.dialog.open).toBe(true);
    });
  });

  describe('hide()', () => {
    it('closes the dialog', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      shareModal.hide();
      expect(shareModal.dialog.open).toBe(false);
    });
  });

  describe('setInstanceInput()', () => {
    it('sets the instance input value', () => {
      const shareModal = new ShareModal();
      shareModal.setInstanceInput('mastodon.social');
      expect(shareModal.instanceInput.value).toBe('mastodon.social');
    });

    it('clears input when given empty string', () => {
      const shareModal = new ShareModal();
      shareModal.setInstanceInput('mastodon.social');
      shareModal.setInstanceInput('');
      expect(shareModal.instanceInput.value).toBe('');
    });

    it('clears input when given undefined', () => {
      const shareModal = new ShareModal();
      shareModal.setInstanceInput('mastodon.social');
      shareModal.setInstanceInput(undefined);
      expect(shareModal.instanceInput.value).toBe('');
    });
  });

  describe('getInstanceInput()', () => {
    it('returns the current instance input value', () => {
      const shareModal = new ShareModal();
      shareModal.instanceInput.value = 'fosstodon.org';
      expect(shareModal.getInstanceInput()).toBe('fosstodon.org');
    });

    it('returns empty string when input is empty', () => {
      const shareModal = new ShareModal();
      expect(shareModal.getInstanceInput()).toBe('');
    });
  });

  describe('onShareX(callback)', () => {
    it('calls callback when X button is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const callback = vi.fn();
      shareModal.onShareX(callback);
      shareModal.xButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(callback).toHaveBeenCalled();
    });
  });

  describe('onShareMastodon(callback)', () => {
    it('calls callback when Mastodon button is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const callback = vi.fn();
      shareModal.onShareMastodon(callback);
      shareModal.mastodonButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(callback).toHaveBeenCalled();
    });
  });

  describe('onCopy(callback)', () => {
    it('calls callback when Copy button is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const callback = vi.fn();
      shareModal.onCopy(callback);
      shareModal.copyButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(callback).toHaveBeenCalled();
    });
  });

  describe('onClose(callback)', () => {
    it('calls callback when close button is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const callback = vi.fn();
      shareModal.onClose(callback);
      shareModal.closeButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(callback).toHaveBeenCalled();
    });

    it('calls callback when dialog backdrop is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const callback = vi.fn();
      shareModal.onClose(callback);
      shareModal.dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(callback).toHaveBeenCalled();
    });

    it('does NOT call callback when modal content is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const callback = vi.fn();
      shareModal.onClose(callback);
      shareModal.dialog.querySelector('.share-modal').dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(callback).not.toHaveBeenCalled();
    });

    it('does NOT close modal when Mastodon button is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const closeCallback = vi.fn();
      shareModal.onClose(closeCallback);
      shareModal.onShareMastodon(() => {});
      shareModal.mastodonButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(closeCallback).not.toHaveBeenCalled();
      expect(shareModal.dialog.open).toBe(true);
    });

    it('does NOT close modal when X button is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const closeCallback = vi.fn();
      shareModal.onClose(closeCallback);
      shareModal.onShareX(() => {});
      shareModal.xButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(closeCallback).not.toHaveBeenCalled();
      expect(shareModal.dialog.open).toBe(true);
    });

    it('does NOT close modal when Copy button is clicked', () => {
      const shareModal = new ShareModal();
      shareModal.show();
      const closeCallback = vi.fn();
      shareModal.onClose(closeCallback);
      shareModal.onCopy(() => {});
      shareModal.copyButton.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(closeCallback).not.toHaveBeenCalled();
      expect(shareModal.dialog.open).toBe(true);
    });
  });
});
