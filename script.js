
const input = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-btn');
const taskList = document.querySelector('#task-list');


let tasks = JSON.parse(localStorage.getItem('minhas_tarefas')) || [];


function renderTasks() {
    taskList.innerHTML = ''; 
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('done');

        
        const taskContent = task.isEditing 
            ? `<input type="text" id="edit-input-${index}" value="${task.text}" class="edit-mode-input" onkeypress="handleEditKey(event, ${index})">`
            : `<strong onclick="toggleTask(${index})">${task.text}</strong>`;

        const actionButtons = task.isEditing
            ? `<button onclick="saveEdit(${index})" title="Salvar">💾</button>`
            : `<button onclick="editTask(${index})" title="Editar">✏️</button>`;

        li.innerHTML = `
            <div class="icon-circle" onclick="toggleTask(${index})">
                ${task.completed ? '✅' : '⚪'}
            </div>
            <div class="task-info">
                ${taskContent}
                <span>Rotina Diária</span>
            </div>
            <div class="actions">
                ${actionButtons}
                <button onclick="removeTask(${index})" title="Excluir">🗑️</button>
            </div>
        `;
        taskList.appendChild(li);
    });
    
    saveToStorage();
}


addBtn.onclick = () => {
    if (input.value.trim() !== "") {
        tasks.push({ text: input.value, completed: false, isEditing: false });
        input.value = ''; 
        renderTasks();
    }
};


function removeTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}


function toggleTask(index) {
    if (!tasks[index].isEditing) { 
        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    }
}


function editTask(index) {
    tasks[index].isEditing = true;
    renderTasks();
    
    const inputEdit = document.getElementById(`edit-input-${index}`);
    inputEdit.focus();
}


function saveEdit(index) {
    const inputEdit = document.getElementById(`edit-input-${index}`);
    if (inputEdit.value.trim() !== "") {
        tasks[index].text = inputEdit.value;
        tasks[index].isEditing = false;
        renderTasks();
    }
}


function handleEditKey(event, index) {
    if (event.key === 'Enter') {
        saveEdit(index);
    }
}


function saveToStorage() {
    localStorage.setItem('minhas_tarefas', JSON.stringify(tasks));
}


renderTasks();
