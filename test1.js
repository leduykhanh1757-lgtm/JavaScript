console.log("Hello World");

const fetchBlogs = async () => {
    const res = await fetch('http://localhost:8000/blogs');
    const data = await res.json();
    console.log("Blogs: ", data);

    const body = document.querySelector('#user tbody');

    // insert data to HTML
    if (data && data.length) {
        data.forEach((user, element) => {
            body.innerHTML += `
                <tr id="row-${user.id}">
                    <td>${user.id}</td>
                    <td>${user.title}</td>
                    <td>${user.author}</td>
                    <td>${user.content}</td>
                    <td><button class="deleteBtn" onclick="deleteBlog(${user.id})"> Xóa </button></td>
                </tr>`;
        });
    }
}

const addNewRow = (user) => {
    const tableBody = document.querySelector('#user tbody');
    // Tạo phần tử dòng mới 
    const newRow = document.createElement('tr');
    // Gán HTML cho dòng 
    newRow.setAttribute('id', `row-${user.id}`);

    newRow.innerHTML = ` 
        <td>${user.id}</td>
        <td>${user.title}</td>
        <td>${user.author}</td>
        <td>${user.content}</td>
        <td><button class="deleteBtn" onclick="deleteBlog(${user.id})"> Xóa </button></td>
    `;
    // Thêm dòng vào cuối bảng 
    tableBody.appendChild(newRow)
}

const handleAddNewBlog = () => {
    const title = document.getElementById('title');
    const author = document.getElementById('author');
    const content = document.getElementById('content');

    const SaveBlog = document.getElementById('Savebtn');

    SaveBlog.addEventListener("click", async () => {
        const rawResponse = await fetch('http://localhost:8000/blogs', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title.value,
                author: author.value,
                content: content.value
            })
        });
        const data = await rawResponse.json();
        addNewRow(data);
        console.log("Phản hồi api: ", data)
    })
}
const deleteBlog = async (id) => {
    if (confirm("Bạn có chắc chắn muốn xóa không?")) {
        // 1. Gọi API xóa trên server
        const res = await fetch(`http://localhost:8000/blogs/${id}`, {
            method: 'DELETE'
        });

        if (res.ok) {
            // 2. Xóa hàng đó trên giao diện HTML ngay lập tức
            const row = document.getElementById(`row-${id}`);
            if (row) {
                row.remove();
            }
            console.log("Đã xóa ID:", id);
        } else {
            alert("Xóa thất bại!");
        }
    }
}
fetchBlogs()
handleAddNewBlog();
