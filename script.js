// The only JavaScript: lock doors whose date hasn't arrived yet.
const pad = v => String(v).padStart(2, '0');
const now = new Date();
const today = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

document.querySelectorAll('.door').forEach(door => {
  const date = door.dataset.date;               // YYYY-MM-DD
  if (date === today) door.classList.add('today');
  if (date > today) {                           // not yet: lock it
    door.classList.add('locked');
    door.dataset.href = door.getAttribute('href');
    door.removeAttribute('href');
    door.title = 'Unlocks on ' + door.querySelector('small').textContent;
  }
});

// If someone types a locked door's address (#day-5), close it again.
function guard() {
  if (location.hash && document.querySelector('.door.locked[data-href="' + location.hash + '"]')) {
    location.replace(location.pathname + location.search + '#');
  }
}
guard();
window.addEventListener('hashchange', guard);
