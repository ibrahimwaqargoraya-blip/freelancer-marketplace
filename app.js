const cards = [...document.querySelectorAll('.talent-card')];
const searchInput = document.querySelector('#talent-search');
const searchForm = document.querySelector('#search-form');
const count = document.querySelector('#results-count');
const emptyState = document.querySelector('#empty-state');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
let activeFilter = 'all';

function updateResults() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  for (const card of cards) {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesQuery = !query || card.dataset.search.includes(query);
    card.hidden = !(matchesCategory && matchesQuery);
    if (!card.hidden) visible += 1;
  }
  count.textContent = `${visible} ${visible === 1 ? 'independent creative' : 'independent creatives'}`;
  emptyState.hidden = visible !== 0;
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  updateResults();
  document.querySelector('#talent').scrollIntoView({ behavior: 'smooth' });
});
searchInput.addEventListener('input', updateResults);

document.querySelectorAll('[data-search]').forEach(button => {
  button.addEventListener('click', () => {
    searchInput.value = button.dataset.search;
    updateResults();
    document.querySelector('#talent').scrollIntoView({ behavior: 'smooth' });
  });
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    updateResults();
  });
});

document.querySelectorAll('.save-button').forEach(button => {
  button.addEventListener('click', () => {
    const saved = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', `${saved ? 'Unsave' : 'Save'} ${button.closest('.talent-card').querySelector('h3').textContent}`);
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mainNav.classList.toggle('open', open);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mainNav.classList.remove('open');
}));

document.querySelector('#year').textContent = new Date().getFullYear();
