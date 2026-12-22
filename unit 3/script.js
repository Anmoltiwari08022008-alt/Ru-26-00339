const button = document.getElementById('toggle');
const more = document.getElementById('more');
button.addEventListener('click', () => {
  more.hidden = !more.hidden;
  button.textContent = more.hidden ? 'Show More' : 'Show Less';
});