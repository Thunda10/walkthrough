(() => {
  const box = document.querySelector('#editing');
  const pairs = [...box.querySelectorAll('.pair')];
  const picker = box.querySelector('.demo');
  const status = box.querySelector('.sr-only[role=status]');
  function show(index) {
    pairs.forEach((pair,i) => pair.hidden = index !== i);
  }
  function restore(img) {
    img.classList.add('missing');
    box.classList.remove('live');
    picker.hidden = true;
    pairs.forEach(pair => pair.hidden = false);
    status.textContent = 'Showing all comparisons. A picture could not load.';
  }
  picker.addEventListener('change', e => {
    const index = Number(e.target.value);
    show(index);
    status.textContent = [...pairs[index].querySelectorAll('img')].map(img =>
      img.nextElementSibling.textContent + '. ' + img.alt).join(' ');
  });
  show(Number(picker.querySelector(':checked').value));
  picker.hidden = false;
  box.classList.add('live');
  const images = box.querySelectorAll('.pair img');
  images.forEach(img => {
    img.addEventListener('error', () => restore(img));
    if (img.complete && !img.naturalWidth) restore(img);
  });
  if ('IntersectionObserver' in window) {
    const nearby = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      nearby.disconnect();
      images.forEach(img => img.loading = 'eager');
    }, {rootMargin:'400px'});
    nearby.observe(box);
  }
  const film = box.querySelector('.film');
  const video = film.querySelector('video');
  const button = film.querySelector('button');
  const message = box.querySelector('.notice');
  const icon = button.querySelector('path');
  const play = icon.getAttribute('d');
  function state(playing, label) {
    film.classList.toggle('playing', playing);
    button.querySelector('span').textContent = label;
    icon.setAttribute('d', playing ? 'M3 1h4v14H3zM9 1h4v14H9z' : play);
  }
  let timer;
  let retry = false;
  function failed() {
    clearTimeout(timer);
    retry = true;
    video.pause();
    video.hidden = true;
    state(false, 'Try again');
    message.textContent = 'The recording could not play. You can still compare the pictures below.';
  }
  function waiting() {
    clearTimeout(timer);
    if (!video.paused) timer = setTimeout(failed, 15000);
  }
  video.addEventListener('error', failed);
  video.addEventListener('waiting', waiting);
  video.addEventListener('playing', () => {
    clearTimeout(timer);
    if (retry || video.paused) return;
    video.style.visibility = '';
    video.hidden = false;
    message.textContent = '';
    state(true, 'Pause');
  });
  video.addEventListener('pause', () => {
    clearTimeout(timer);
    if (!retry) state(false, video.ended ? 'Replay edit' : 'Resume edit');
  });
  video.addEventListener('ended', () => {
    state(false, 'Replay edit');
  });
  button.addEventListener('click', () => {
    if (!video.paused) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src') || retry) {
      retry = false;
      video.preload = 'auto';
      video.src = matchMedia('(max-width:44.9375em)').matches ? 'assets/editing/hall-edit-phone.mp4' : 'assets/editing/hall-edit.mp4';
      video.load();
    }
    if (video.hidden) {
      video.style.visibility = 'hidden';
      video.hidden = false;
    }
    message.textContent = '';
    state(true, 'Pause');
    video.play().catch(error => { if (error.name !== 'AbortError') failed(); });
    waiting();
  });
  button.hidden = false;
})();
