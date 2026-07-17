import { siMastodon, siMisskey } from 'simple-icons';
import { ClipboardCopy } from 'lucide';

function iconSvg(icon, className) {
  return `<svg class="${className}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="${icon.path}"/></svg>`;
}

function lucideIcon(icon, className) {
  const children = icon.map(([tag, attrs]) => {
    const pairs = Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ');
    return `<${tag} ${pairs}/>`;
  }).join('');
  return `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${children}</svg>`;
}

export class ShareModal {
  constructor() {
    this.dialog = document.getElementById('share-dialog');
    this.closeButton = this.dialog.querySelector('.share-close');
    this.xButton = this.dialog.querySelector('.x-button');
    this.mastodonButton = this.dialog.querySelector('.mastodon-button');
    this.copyButton = this.dialog.querySelector('.copy-button');
    this.instanceInput = this.dialog.querySelector('.instance-input');

    // Inject icons
    this.mastodonButton.innerHTML = iconSvg(siMastodon, 'icon-mastodon') + iconSvg(siMisskey, 'icon-misskey');
    this.copyButton.innerHTML = lucideIcon(ClipboardCopy, 'icon-copy');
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
