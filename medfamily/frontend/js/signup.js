const form = 
document.querySelector(".signup-form");

form.addEventListener("submit", function (e) {e.preventDefault();
    
    const fullName =
    form.querySelector('input[type="text"]').value.trim();

    const email = 
    form.querySelector('input[type="email"]').value.trim();

    const password = form.querySelectorAll('input[type="password"]')[0].value;

    const confirmPassword = form.querySelectorAll('input[type="password"]')[1].value;

    if (!fullName || !email || !password || !confirmPassword) {
        alert("All fields are required.");
        return;
    }
    if (password.length <6) {
        alert("Password must be at least 6 characters.");
        return;
    }
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", email);
    formData.append("password", password);

    fetch("http://localhost/medfamily/backend/auth/signup.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            window.location.href = "http://localhost/medfamily/frontend/family.html";
        }else {
            alert("Sign up failed. Email may already exist.");
        }
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Unable to connect to server.");
    });
});
