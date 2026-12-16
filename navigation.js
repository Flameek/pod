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
  const panels = [chapter.querySelector('.chapter-start'), chapter.querySelector('.diagram'), chapter.querySelector('.theory-section'), chapter.querySelector('.source-book')];
  const selected = panels.findLast(panel => panel.getBoundingClientRect().top <= offset);
  chapter.querySelectorAll('.chapter-actions a').forEach(link => {
    if (selected && link.hash === '#' + selected.id) link.setAttribute('aria-current', 'location');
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
