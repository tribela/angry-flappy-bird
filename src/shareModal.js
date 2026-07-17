export class ShareModal {
  constructor() {
    this.dialog = document.getElementById('share-dialog');
    this.closeButton = this.dialog.querySelector('.share-close');
    this.xButton = this.dialog.querySelector('.x-button');
    this.mastodonButton = this.dialog.querySelector('.mastodon-button');
    this.copyButton = this.dialog.querySelector('.copy-button');
    this.instanceInput = this.dialog.querySelector('.instance-input');
  }

  show() {
    this.dialog.showModal();
  }

  hide() {
    this.dialog.close();
  }

  setInstanceInput(value) {
    this.instanceInput.value = value || '';
  }

  getInstanceInput() {
    return this.instanceInput.value;
  }

  onShareX(callback) {
    this.xButton.addEventListener('click', callback);
  }

  onShareMastodon(callback) {
    this.mastodonButton.addEventListener('click', callback);
  }

  onCopy(callback) {
    this.copyButton.addEventListener('click', callback);
  }

  onClose(callback) {
    this.closeButton.addEventListener('click', callback);
    this.dialog.addEventListener('click', (e) => {
      if (e.target === this.dialog) {
        callback();
      }
    });
  }
}
