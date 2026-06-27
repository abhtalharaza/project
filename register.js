
let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("regForm").onsubmit = function (e) {
e.preventDefault();
let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value;

if (users.find(user => user.email === email)) {
alert("Email already exists!");
return;
}

users.push({
    id: Date.now(),
    name: name,
    email: email,
    password: password
});
localStorage.setItem("users", JSON.stringify(users));
alert("Registration Successful!");
location.href = "index.html";
};