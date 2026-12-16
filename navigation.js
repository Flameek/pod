const quickNav = document.querySelector('.quick-nav');
quickNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { quickNav.open = false; });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && quickNav?.open) {
    quickNav.open = false;
    quickNav.querySelector('summary').focus();
  }
});
document.addEventListener('click', event => {
  if (quickNav?.open && !quickNav.contains(event.target)) quickNav.open = false;
});

const readingChapters = [...document.querySelectorAll('.chapter')];
const chapterLinks = [...document.querySelectorAll('.book-nav a, .quick-nav li a')];

function markReadingPosition() {
  const offset = (document.querySelector('.topbar')?.offsetHeight || 0) + 108;
  const chapter = readingChapters.find(section => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= offset && bounds.bottom > offset;
  });
  chapterLinks.forEach(link => {
    if (chapter && link.hash === '#' + chapter.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  if (!chapter) return;
  const links = [...chapter.querySelectorAll('.chapter-actions a')];
  const selected = links.findLast(link => {
    const panel = document.getElementById(link.hash.slice(1));
    return panel && panel.getBoundingClientRect().top <= offset;
  });
  links.forEach(link => {
    if (link === selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

let scheduled = false;
function scheduleReadingPosition() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => { scheduled = false; markReadingPosition(); });
}
window.addEventListener('scroll', scheduleReadingPosition, {passive:true});
window.addEventListener('hashchange', scheduleReadingPosition);
window.addEventListener('resize', scheduleReadingPosition);
scheduleReadingPosition();
