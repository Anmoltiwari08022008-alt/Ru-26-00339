// Loads details from student.json (works on GitHub Pages or a local server).
function fillList(id, items) {
  const list = document.getElementById(id);
  list.textContent = '';
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
}

fetch('student.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById('name').textContent = data.name;
    document.getElementById('about-text').textContent = data.about;
    fillList('education-list', data.education);
    fillList('skills-list', data.skills);
    const email = document.getElementById('email');
    email.textContent = data.email;
    email.href = 'mailto:' + data.email;
    const github = document.getElementById('github');
    github.textContent = 'github.com/' + data.github;
    github.href = 'https://github.com/' + data.github;
  })
  .catch(() => console.log('Showing the default details from index.html'));
  