const loginForm =
document.querySelector(".login-form");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value.trim();

    const password = loginForm.querySelector('input[type="password"]').value;
    if (!email || !password) {
        alert("Email and password are required.");
        return;
    }

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    fetch("http://localhost/medfamily/backend/auth/login.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem("user_id", data.user_id);
            window.location.href = "family.html";
        } else {
            alert("Invalid email or password.");
        }
    })
    .catch(error => {
        console.error("Login error:",error);
        alert("Unable to connect to server.");
    });
});