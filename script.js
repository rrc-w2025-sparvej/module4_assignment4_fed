
const form = document.getElementById("movieForm");


form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    
    clearErrors();

   
    if (validateForm()) {
        console.log("Form validated successfully!");
        form.submit(); 
    } else {
        console.log("Validation failed");
    }
});


function validateForm() {
    let isValid = true;

    const userName = document.getElementById("userName");
    const email = document.getElementById("email");
    const genre = document.querySelector('input[name="genre"]:checked');
    const platform = document.getElementById("platform");
    const movieCode = document.getElementById("movieCode");

    
    if (userName.value.trim() === "") {
        showError("userName", "Name cannot be empty");
        isValid = false;
    }

 
    const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!emailPattern.test(email.value.trim())) {
        showError("email", "Please enter a valid email address");
        isValid = false;
    }

    
    if (!genre) {
        showError("genre", "Please select a movie genre");
        isValid = false;
    }

    
    if (platform.value === "") {
        showError("platform", "Please select a platform");
        isValid = false;
    }

    
    const codePattern = /^MOV-\d{4}$/;
    if (!codePattern.test(movieCode.value.trim())) {
        showError("movieCode", "Code must be in the format MOV-1234");
        isValid = false;
    }

    return isValid;
}


function showError(fieldName, message) {
    const errorField = document.getElementById(`${fieldName}Error`);
    if (errorField) {
        errorField.textContent = message;
        errorField.classList.add("error-visible");
    } else {
        console.error(`Error span not found for field: ${fieldName}`);
    }
}


function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((errorField) => {
        errorField.textContent = "";
        errorField.classList.remove("error-visible");
    });
}