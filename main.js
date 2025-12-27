
const addBtn = document.getElementById('addTodobtn');
const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');
const itemsLeftSpan = document.querySelector('.items-left');
const clearCompletedBtn = document.querySelector('.clear-completed');
const filterButtons = document.querySelectorAll('.filter-btn');
let currentFilter = 'all';
// try to load saved todos from local storage if present

const saved = localStorage.getItem('todos');
// const todos = saved? JSON.parse(saved):[];
let todos;
if (saved !== null) {
    todos = JSON.parse(saved);
} else {
    todos = [];
}  
//add new todo
function saveTodos(){
    localStorage.setItem('todos',JSON.stringify(todos)); 
}
function createTodoNode(todo, index) {
    const li = document.createElement('li');
    li.classList.add('todo-item');
     if (todo.completed) {
        li.classList.add('completed');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('todo-checkbox');
    checkbox.checked = !!todo.completed;

    checkbox.addEventListener("change",()=>{
        todo.completed = checkbox.checked;
        saveTodos();
        render();
    })
    //text of the todo
    const textSpan = document.createElement("span");
    textSpan.classList.add('todo-text');
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if(todo.completed){
        textSpan.style.textDecoration = 'line-through';
    }else {
    textSpan.style.textDecoration = 'none';
}
        //add double-click event listener to edit todo
         textSpan.addEventListener("dblclick",()=>{
            const newText = prompt("Edit todo",todo.text);
            if (newText !== null){
                todo.text = newText.trim()
                textSpan.textContent = todo.text;
                saveTodos();
                render();
            } 
            });
        // delete todo
        const delBtn =document.createElement("button");
        delBtn.classList.add('delete-btn');
        delBtn.textContent = "x";
        delBtn.addEventListener('click',()=>{
            todos.splice(index,1);
            render();
            saveTodos();
        }) 
    // build the structure
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);

    return li;   // return the final DOM node
    }   

// render 
function render() {
    list.innerHTML = '';

    todos.forEach((todo, index) => {
        // apply filter
        if (currentFilter === 'active' && todo.completed) return;
        if (currentFilter === 'completed' && !todo.completed) return;

        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });

    // update "items left"
    const itemsLeft = todos.filter(t => !t.completed).length;
    itemsLeftSpan.textContent = `${itemsLeft} item${itemsLeft === 1 ? '' : 's'} left`;
}
function addTodo(){
    const text  = input.value.trim();
    if(!text){
        return ;
    }
    todos.push({
        text: text,  
        completed:false
    });
    saveTodos();
    render();
    input.value="";
}
addBtn.addEventListener("click", addTodo);
render();
input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") addTodo();
});
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('all')) {
            currentFilter = 'all';
        } else if (btn.classList.contains('active')) {
            currentFilter = 'active';
        } else if (btn.classList.contains('completed')) {
            currentFilter = 'completed';
        }

        // visual selected state
        filterButtons.forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');

        render();
    });
});

// Make "All Tasks" selected by default on load
filterButtons.forEach(btn => {
    if (btn.classList.contains('all')) {
        btn.classList.add('is-selected');
    }
});

// Clear completed button
clearCompletedBtn.addEventListener('click', () => {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    render();
});

// Initial render
render();