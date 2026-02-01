console.log("Hello World");

/*const element = document.getElementById("myBtn");

const element2 = document.getElementById("myText");

const element3 = document.getElementById("backBtn");

console.log(element, element2, element3);

element.addEventListener("click", function () {
    alert("You clicked me!");
    //element2.innerText = "change text";
    //element2.innerHTML = "<strong> Supachoke </strong> <em> Sarachate </em>";
    //element2.style.color = "red";
    //element2.style.backgroundColor = "blue";
    //element2.classList.add("textStyle", "anotherStyle");
});

element3.addEventListener("click", function () {
    element2.innerText = "Hello Khanh";
    element2.style.color = "black";
    element2.style.backgroundColor = "unset";
    element2.classList.remove("textStyle", "anotherStyle");
});*/

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const submitButton = document.getElementById("SubmitBtn");

submitButton.addEventListener("click", () => {
    const username = usernameInput.value;
    const password = passwordInput.value;
    if (username === "admin" && password === "1234") {
        alert("Login successful!");
        window.location.href = "test6.HTML";
    } else {
        alert("Invalid username or password.");
        usernameInput.style.borderColor = "red";
        passwordInput.style.borderColor = "red";
    }
});