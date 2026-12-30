const theme = document.querySelector('#theme');
const layouts = document.querySelectorAll('[data-layout]');
const about = document.querySelector('dialog');

function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
}

function setLayout(layout) {
  document.querySelector('.projects').classList.toggle('list', layout === 'list');
  for (const button of layouts) {
    button.setAttribute('aria-pressed', String(button.dataset.layout === layout));
  }
}

function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Controls still work when persistent storage is disabled.
  }
}

theme.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  remember('mylis-theme', dark ? 'dark' : 'light');
});

for (const button of layouts) {
  button.addEventListener('click', () => {
    setLayout(button.dataset.layout);
    remember('mylis-layout', button.dataset.layout);
  });
}

document.querySelector('#about').addEventListener('click', () => about.showModal());
about.addEventListener('click', event => {
  if (event.target !== about) return;
  const rect = about.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) about.close();
});

try {
  if (localStorage.getItem('mylis-theme') === 'dark') setTheme(true);
  if (localStorage.getItem('mylis-layout') === 'list') setLayout('list');
} catch {
  // Use the default light grid.
}
