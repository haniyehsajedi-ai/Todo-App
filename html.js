const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');


let tasks = [];


addBtn.addEventListener('click', addTask);


function addTask(){
if(input.value === '') return;
const task = {
text: input.value,
done: false
};


tasks.push(task);
input.value = '';
render();
}


function render() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    li.innerHTML = `
<span>${task.text}</span>
<button onclick="removeTask(${index})">❌</button>
`;

    li.querySelector("span").addEventListener("click", () => {
      task.done = !task.done;
      render();
    });

    list.appendChild(li);
  });
}

function removeTask(index) {
  tasks.splice(index, 1);
  render();
}