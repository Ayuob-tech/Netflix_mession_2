// Selecting elements from the HTML
var loginForm = document.getElementById("loginForm");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var errorMessage = document.getElementById("error-message");

// Listening for the form submit event
loginForm.addEventListener("submit", function(event) {
    // Prevent the default automatic page refresh
    event.preventDefault(); 
    
    // Reset previous error messages
    errorMessage.textContent = "";

    var emailValue = emailInput.value;
    var passwordValue = passwordInput.value;

    // Validation 1: Check if the email contains '@' (basic validation)
    if (emailValue.indexOf("@") === -1) {
        errorMessage.textContent = "Please enter a valid email address.";
        return; 
    }

    // Validation 2: Check password length
    if (passwordValue.length < 6) {
        errorMessage.textContent = "Password must be at least 6 characters long.";
        return; 
    }

    // If everything is valid - perform a relative redirect as requested by the lecturer
    window.location.href = "profiles.html"; 
});