document.querySelector("#copyright-year").textContent = new Date().getFullYear();

const logo = document.querySelector('.logo');
const surprise = document.querySelector('#surprise');
logo.disabled = false;
logo.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  logo.setAttribute('aria-pressed', String(dark));
  surprise.hidden = !dark;
});

const menu = document.querySelector('.menu');
const links = document.querySelector('#links');
const mobile = matchMedia('(max-width: 600px)');

function updateNavigation() {
  if (mobile.matches) {
    links.popover = 'auto';
    menu.hidden = false;
  } else {
    links.removeAttribute('popover');
    menu.hidden = true;
  }
}

if ('popover' in links) {
  updateNavigation();
  mobile.addEventListener('change', updateNavigation);
}
