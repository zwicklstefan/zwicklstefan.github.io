// Vergrößert Screenshots auf der Seite. Ohne JavaScript öffnen die Links das Bild direkt.
const viewer = document.getElementById('viewer');
const picture = viewer.querySelector('img');
const caption = viewer.querySelector('p');
let group = [];
let index = 0;

function show(i) {
  index = (i + group.length) % group.length;
  const link = group[index];
  const text = (link.querySelector('span') || link.parentElement.querySelector('figcaption')).textContent;
  picture.src = link.href;
  picture.alt = text;
  caption.textContent = `${text} (${index + 1} von ${group.length})`;
}

document.querySelectorAll('[data-shot]').forEach(link => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  group = [...link.closest('article').querySelectorAll('[data-shot]')];
  show(group.indexOf(link));
  viewer.showModal();
}));

viewer.addEventListener('click', event => {
  const step = event.target.dataset.step;
  if (step) show(index + Number(step));
  else if (event.target === viewer || 'close' in event.target.dataset) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') show(index + 1);
  if (event.key === 'ArrowLeft') show(index - 1);
});
