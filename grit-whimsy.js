const featured = document.querySelector('#latest-song');
const songs = document.querySelector('#song-list');
const releases = [...document.querySelectorAll('.track[data-release]')]
  .sort((first, second) => second.dataset.release.localeCompare(first.dataset.release));
if (releases.length) {
  featured.replaceChildren(releases[0]);
  releases[0].classList.add('featured');
  releases.slice(1).forEach(track => track.classList.remove('featured'));
  songs.prepend(...releases.slice(1));
}
document.addEventListener('play', event => {
  if (!(event.target instanceof HTMLAudioElement)) return;
  document.querySelectorAll('audio').forEach(player => {
    if (player !== event.target) player.pause();
  });
}, true);
