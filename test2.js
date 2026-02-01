console.log('hello world');

/*const greeting = (name, callback) => {
    console.log(`Hello, ${name}!`);
    callback();
}

const hello = () => {
    console.log('Hello there!');
}

greeting('Alice', hello);


fetch('http://localhost:8000/users')
    .then(response => response.json())
    .then(data => console.log('fetched data:', data))

const fetchData = async () => {
    const response = await fetch('http://localhost:8000/users');
    const data = await response.json();
    console.log('fetch async data:', data);
}

fetchData();
*/

const fetchUsers = async () => {
    const res = await fetch('http://localhost:8000/users');
    const data = await res.json();
    console.log('data:', data);

    const body = document.querySelector('#user tbody');

    if (data && data.length) {
        data.forEach((user, element) => {
            body.innerHTML += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                </tr>`;
        });
    }
}
fetchUsers();