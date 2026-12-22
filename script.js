const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const statusText = document.getElementById('status');

let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem('tasks')) || [];
} catch (e) {
  tasks = [];
}

function save() {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (e) {
    console.warn('Could not save tasks', e);
  }
}

function render() {
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    const label = document.createElement('label');
    const box = document.createElement('input');
    const text = document.createElement('span');
    const remove = document.createElement('button');

    box.type = 'checkbox';
    box.checked = task.done;
    box.addEventListener('change', () => {
      task.done = box.checked;
      save();
      render();
    });

    text.textContent = ' ' + task.text;

    remove.textContent = 'Delete';
    remove.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
    });

    label.append(box, text);
    li.append(label, remove);
    list.append(li);
  });

  const left = tasks.filter(task => !task.done).length;
  statusText.textContent = tasks.length
    ? `${left} left to do`
    : 'No tasks yet. Add your first one above.';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = '';
  save();
  render();
});

render();
