// Arquivo: script-mal.js
// Função: Alternar entre visualização de Grid e Lista

const gridBtn = document.querySelector('.tabs button:nth-child(1)');
const listBtn = document.querySelector('.tabs button:nth-child(2)');
const gridView = document.querySelector('.grid');
const listView = document.querySelector('.list');

// Inicialmente mostrar grid e esconder lista
listView.style.display = 'none';

function showGrid() {
  gridView.style.display = 'grid';
  listView.style.display = 'none';
  gridBtn.classList.add('active');
  listBtn.classList.remove('active');
}

function showList() {
  gridView.style.display = 'none';
  listView.style.display = 'flex';
  gridBtn.classList.remove('active');
  listBtn.classList.add('active');
}

gridBtn.addEventListener('click', showGrid);
listBtn.addEventListener('click', showList);

// Opcional: toggle dark mode
const darkToggle = document.createElement('button');
darkToggle.textContent = '🌙';
darkToggle.className = 'btn';
document.querySelector('.actions').appendChild(darkToggle);

darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
