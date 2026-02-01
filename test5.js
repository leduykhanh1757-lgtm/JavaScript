console.log("Hello, World!");

const saveBtn = document.getElementById("saveButton");
const inputField = document.getElementById("nameInput");

function getRandom(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

if (saveBtn) {
    saveBtn.addEventListener("click", function () {
        const myTodo = {
            id: getRandom(1, 1000),
            name: inputField.value
        }

        const currentTodostr = localStorage.getItem("todoItem");
        // đã tồn tại trước đây
        if (currentTodostr) {
            //convert string to Object
            const currentTodo = JSON.parse(currentTodostr)

            // push thêm todo
            currentTodo.push(myTodo)
            localStorage.setItem("todoItem", JSON.stringify(currentTodo));
        }
        else {
            localStorage.setItem("todoItem", JSON.stringify([myTodo]));
        }
        window.location.href = 'test5.HTML'
    });
}

const generateTodoTable = () => {
    const todoListStr = localStorage.getItem("todoItem");
    if (todoListStr) {
        const todoList = JSON.parse(todoListStr);

        const body = document.querySelector('#user tbody');

        if (todoList && todoList.length) {
            todoList.forEach((todo, index) => {
                body.innerHTML += `
                <tr>
                    <td>${todo.id}</td>
                    <td>${todo.name}</td>
                    <td><button data-id = ${todo.id} class = "btnDelete" >Xóa</button></td>
                </tr>`;
            });
        }
    }
}
generateTodoTable()

const deleteBtn = document.querySelectorAll(".btnDelete");

if (deleteBtn) {
    deleteBtn.forEach((btn, index) => {
        console.log(btn, index);
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            handleDeleteTodo(id)
        })
    })
}

const handleDeleteTodo = (id) => {
    const todoListStr = localStorage.getItem("todoItem")
    if (todoListStr) {
        const todoList = JSON.parse(todoListStr);
        console.log(todoList, id)
        const newTodo = todoList.filter((todo, index) => todo.id + "" !== id);
        localStorage.setItem("todoItem", JSON.stringify(newTodo))
        window.location.reload();
    }
}