if (localstorage.getItem("currentUser")) {
    window.location.href = "dashboard.html";
}



const toggleBtn = document.getElementById("toggle");
const passwordInput = document.getElementById("password");

toggleBtn.addEventListener("click", () => {
    passwordInput.type =
        passwordInput.type === "password"
            ? "text"
            : "password";
});


const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(function (item) {
        return (
            item.email === email &&
            item.password === password
        );
    });

    if (user) {
        localStorage.setItem(
            "currentUser",
            JSON.stringify(user)
        );
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Email or Password");
    }
});