export function buildShareText(score, lang, url) {
  const paddedScore = String(score).padStart(5, '0');
  const template = lang.toLowerCase().startsWith('ko')
    ? `Angry Flappy Bird에서 ${paddedScore}점을 기록했어요. ${url} #AngryFlappyBird`
    : `I scored ${paddedScore} in Angry Flappy Bird. ${url} #AngryFlappyBird`;
  return template;
}

export function buildMastodonUrl(instance, text) {
  const cleanInstance = instance.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const encodedText = encodeURIComponent(text);
  return `https://${cleanInstance}/share?text=${encodedText}`;
}

export function buildTwitterUrl(text) {
  const encodedText = encodeURIComponent(text);
  return `https://twitter.com/intent/tweet?text=${encodedText}`;
}
