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

function watchAudio(player) {
  const notice=document.createElement('p');
  notice.hidden=true;
  notice.setAttribute('role','status');
  player.after(notice);
  const showError=()=>{
    notice.textContent='This audio could not load. Try again, or ';
    const link=document.createElement('a');
    link.href=player.currentSrc||player.querySelector('source')?.src||player.src;
    link.textContent='open the audio directly';
    notice.append(link,'.');
    notice.hidden=false;
  };
  player.addEventListener('error',showError);
  player.querySelectorAll('source').forEach(source=>source.addEventListener('error',showError));
  player.addEventListener('loadeddata',()=>{notice.hidden=true;notice.replaceChildren()});
}
document.querySelectorAll('audio').forEach(watchAudio);
