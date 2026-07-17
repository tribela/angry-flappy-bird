import { describe, it, expect, beforeEach } from 'vitest';
import { buildShareText, buildMastodonUrl, buildTwitterUrl } from '../share.js';

describe('buildShareText', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('buildShareText(5, "ko", "https://example.com") → Korean template with padded score', () => {
    const result = buildShareText(5, 'ko', 'https://example.com');
    expect(result).toBe('Angry Flappy Bird에서 00005점을 기록했어요. https://example.com #AngryFlappyBird');
  });

  it('buildShareText(5, "en", "https://example.com") → English template with padded score', () => {
    const result = buildShareText(5, 'en', 'https://example.com');
    expect(result).toBe('I scored 00005 in Angry Flappy Bird. https://example.com #AngryFlappyBird');
  });

  it('buildShareText(0, "ko", "https://example.com") → zero score padded to 00000', () => {
    const result = buildShareText(0, 'ko', 'https://example.com');
    expect(result).toBe('Angry Flappy Bird에서 00000점을 기록했어요. https://example.com #AngryFlappyBird');
  });

  it('buildShareText(123, "ko-KR", "https://example.com") → Korean locale variant uses Korean template', () => {
    const result = buildShareText(123, 'ko-KR', 'https://example.com');
    expect(result).toBe('Angry Flappy Bird에서 00123점을 기록했어요. https://example.com #AngryFlappyBird');
  });
});

describe('buildMastodonUrl', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('buildMastodonUrl("mastodon.social", "hello") → basic share URL', () => {
    const result = buildMastodonUrl('mastodon.social', 'hello');
    expect(result).toBe('https://mastodon.social/share?text=hello');
  });

  it('buildMastodonUrl("https://mastodon.social", "hello world") → strips https://, URL-encodes text', () => {
    const result = buildMastodonUrl('https://mastodon.social', 'hello world');
    expect(result).toBe('https://mastodon.social/share?text=hello%20world');
  });

  it('buildMastodonUrl("mastodon.social/", "test") → strips trailing slash', () => {
    const result = buildMastodonUrl('mastodon.social/', 'test');
    expect(result).toBe('https://mastodon.social/share?text=test');
  });
});

describe('buildTwitterUrl', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('buildTwitterUrl("hello") → basic intent URL', () => {
    const result = buildTwitterUrl('hello');
    expect(result).toBe('https://twitter.com/intent/tweet?text=hello');
  });

  it('buildTwitterUrl("hello world") → URL-encodes space as %20', () => {
    const result = buildTwitterUrl('hello world');
    expect(result).toBe('https://twitter.com/intent/tweet?text=hello%20world');
  });
});
