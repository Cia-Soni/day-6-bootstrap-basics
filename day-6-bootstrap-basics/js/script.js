const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        message.textContent = "All fields are required ❌";
        message.className = "text-danger text-center";
        return;
    }

    if (username === "admin" && password === "12345") {
        message.textContent = "Login successful ✅";
        message.className = "text-success text-center";
    } else {
        message.textContent = "Invalid username or password ❌";
        message.className = "text-danger text-center";
    }
});
