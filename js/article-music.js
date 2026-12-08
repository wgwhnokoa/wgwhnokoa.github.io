(() => {
  'use strict';
  const card = document.querySelector('.article-music');
  if (!card || !/^\d+$/.test(card.dataset.songId)) return;
  const start = card.querySelector('.article-music-start');
  const stop = card.querySelector('.article-music-stop');
  const slot = card.querySelector('.article-music-player');
  let host = document;
  try { if (window.parent.location.origin === location.origin) host = window.parent.document; } catch {}
  function closeMusic() {
    slot.replaceChildren();
    start.hidden = false;
    stop.hidden = true;
  }
  start.addEventListener('click', () => {
    host.querySelectorAll('audio, video').forEach(media => media.pause());
    const frame = document.createElement('iframe');
    frame.title = '恋文 — やなぎなぎ，网易云音乐播放器';
    frame.allow = 'autoplay';
    frame.src = 'https://music.163.com/outchain/player?type=2&id=' + card.dataset.songId + '&auto=1&height=66';
    slot.replaceChildren(frame);
    start.hidden = true;
    stop.hidden = false;
  });
  stop.addEventListener('click', closeMusic);
  function onBackgroundPlay(event) {
    if (event.target.matches?.('audio, video')) closeMusic();
  }
  host.addEventListener('play', onBackgroundPlay, true);
  window.addEventListener('pagehide', () => {
    closeMusic();
    host.removeEventListener('play', onBackgroundPlay, true);
  }, { once: true });
})();
