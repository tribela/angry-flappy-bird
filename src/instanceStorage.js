export class InstanceStorage {
  constructor() {}

  get() {
    try {
      return localStorage.getItem('flappyShareInstance');
    } catch {
      return null;
    }
  }

  set(value) {
    try {
      localStorage.setItem('flappyShareInstance', value);
    } catch {
      // localStorage unavailable (private mode, unsupported browser)
    }
  }
}
