document.addEventListener("DOMContentLoaded", () => {
    const signInForm = document.getElementById("signInForm");
    const signUpForm = document.getElementById("signUpForm");
    const showSignUp = document.getElementById("showSignUp");
    const showSignIn = document.getElementById("showSignIn");

    // Switch forms
    showSignUp.addEventListener("click", (e) => {
        e.preventDefault();
        signInForm.classList.remove("active");
        signUpForm.classList.add("active");
    });

    showSignIn.addEventListener("click", (e) => {
        e.preventDefault();
        signUpForm.classList.remove("active");
        signInForm.classList.add("active");
    });

    // Fake database (localStorage simulation)
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Sign Up functionality
    signUpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("signup-name").value;
        const email = document.getElementById("signup-email").value;
        const password = document.getElementById("signup-password").value;

        // Check if user already exists
        if (users.find(user => user.email === email)) {
            alert("User already exists! Please Sign In.");
            return;
        }

        // Save new user
        users.push({ name, email, password });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Account created successfully! Please Sign In.");
        signUpForm.reset();
        signUpForm.classList.remove("active");
        signInForm.classList.add("active");
    });

    // Sign In functionality
    signInForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("signin-email").value;
        const password = document.getElementById("signin-password").value;

        const user = users.find(user => user.email === email && user.password === password);

        if (user) {
            alert(`Welcome back, ${user.name}!`);
            signInForm.reset();
        } else {
            alert("Invalid email or password!");
        }
    });
});
