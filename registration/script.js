const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const password = document.querySelectorAll("input[type='password']")[0].value;
    const confirmPassword = document.querySelectorAll("input[type='password']")[1].value;

    if(password !== confirmPassword){
        alert("Passwords do not match!");
        return;
    }

    if(password.length < 8){
        alert("Password must be at least 8 characters long.");
        return;
    }

    alert("Registration Successful!");

    form.reset();

});