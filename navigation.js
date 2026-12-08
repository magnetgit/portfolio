(() => {
 const detailIds = ['ax-robot','tripa-update','tripa-process','tripa-video','game-guide','cloud-tripa','pcbang','yacht-dice-lounge'];
 // Hosting also serves this document at the canonical /projects URL.
 const isArchive = document.querySelector('.archive-top') !== null;
 const reveal = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!isArchive && detailIds.includes(id)) { location.replace('projects.html#' + id); return; }
  const target = document.getElementById(id);
  if (!target) return;
  const fold = target.querySelector(':scope > details');
  if (fold) fold.open = true;
  for (let parent = target.parentElement; parent; parent = parent.parentElement) if (parent.tagName === 'DETAILS') parent.open = true;
  if (isArchive) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
 };
 window.addEventListener('hashchange', reveal);
 document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.getAttribute('href') === location.hash) reveal();
 });
 reveal();
})();
