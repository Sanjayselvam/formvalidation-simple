function validateForm() {
    const username = document.getElementById("username").value;
    const errorMessage = document.getElementById("error-message");

    if (username === ""){
        errorMessage.textContent = "Username is required";
        return false; //prevents the form submission
    } else {
        errorMessage.textContent = " ";
        alert("Form submitted successfully!");
        return true;
    }
}