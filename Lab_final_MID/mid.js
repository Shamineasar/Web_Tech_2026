<<<<<<< HEAD
const form = document.getElementById("myForm");

let wrongAttempts = 0;
let isLocked = false;

// Correct Password (for demo purpose)
const correctPassword = "Club@123";

// Submit Event
form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Clear previous messages
    clearErrors();

    if (isLocked) {
        document.getElementById("passwordError").innerHTML =
            "Password is locked. Try again after 1 minute.";
        return;
    }

    // Input Values
    let fname    = document.getElementById("fname");
    let lname    = document.getElementById("lname");
    let email    = document.getElementById("email");
    let password = document.getElementById("password");
    let category = document.getElementById("category");
    let reason   = document.getElementById("reason");

    let gender = document.querySelector('input[name="gender"]:checked');
    let clubs  = document.querySelectorAll('input[name="club"]:checked');

    let valid = true;

    // ------------------------
    // First Name Validation
    // ------------------------

    if (fname.value.trim() == "") {

        showError(fname, "fnameError", "First name is required.");
        valid = false;

    } else if (!/^[A-Za-z ]+$/.test(fname.value.trim())) {

        showError(fname, "fnameError", "Only letters are allowed.");
        valid = false;

    } else {

        showSuccess(fname);

    }

    // ------------------------
    // Last Name Validation
    // ------------------------

    if (lname.value.trim() == "") {

        showError(lname, "lnameError", "Last name is required.");
        valid = false;

    } else if (!/^[A-Za-z ]+$/.test(lname.value.trim())) {

        showError(lname, "lnameError", "Only letters are allowed.");
        valid = false;

    } else {

        showSuccess(lname);

    }

    // ------------------------
    // Email Validation
    // ------------------------

    if (email.value.trim() == "") {

        showError(email, "emailError", "Email is required.");
        valid = false;

    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {

        showError(email, "emailError", "Invalid email address.");
        valid = false;

    } else {

        showSuccess(email);

    }


    // ------------------------
    // Password Validation
    // Correct Password = Club@123
    // ------------------------

    if (password.value == "") {

        showError(password, "passwordError", "Password is required.");
        valid = false;

    } else if (password.value != correctPassword) {

        wrongAttempts++;

        showError(
            password,
            "passwordError",
            "Wrong Password! Attempt " + wrongAttempts + " of 3."
        );

        valid = false;

        if (wrongAttempts >= 3) {

            isLocked = true;

            document.getElementById("passwordError").innerHTML =
                "Too many wrong attempts. Password locked for 1 minute.";

            password.disabled = true;

            setTimeout(function () {

                isLocked = false;
                wrongAttempts = 0;
                password.disabled = false;

                document.getElementById("passwordError").innerHTML =
                    "Password unlocked. Try again.";

            }, 60000);

        }

    } else {

        wrongAttempts = 0;
        showSuccess(password);

    }

    // ------------------------
    // Gender Validation
    // ------------------------

    if (gender == null) {

        document.getElementById("genderError").innerHTML =
            "Please select your gender.";

        valid = false;

    }

    // ------------------------
    // Club Category Validation
    // ------------------------

    if (category.value == "") {

        showError(category, "categoryError", "Please select a club category.");
        valid = false;

    } else {

        showSuccess(category);

    }

    // ------------------------
    // Interested Clubs Validation
    // ------------------------

    if (clubs.length == 0) {

        document.getElementById("clubError").innerHTML =
            "Select at least one club.";

        valid = false;

    }

    // ------------------------
    // Reason Validation
    // ------------------------

    if (reason.value.trim() == "") {

        showError(reason, "reasonError", "This field is required.");
        valid = false;

    } else if (reason.value.trim().length < 20) {

        showError(reason, "reasonError", "Reason must be at least 20 characters.");
        valid = false;

    } else {

        showSuccess(reason);

    }

    // ------------------------
    // Success
    // ------------------------

    if (valid) {

        alert("Registration Submitted Successfully!");

        form.reset();

        clearErrors();

    }

});

// ==========================
// Functions
// ==========================

// Show Error
function showError(input, errorId, message) {

    input.classList.add("errorBorder");
    input.classList.remove("successBorder");

    document.getElementById(errorId).innerHTML = message;

}

// Show Success
function showSuccess(input) {

    input.classList.remove("errorBorder");
    input.classList.add("successBorder");

}

// Clear All Errors
function clearErrors() {

    let errors = document.querySelectorAll(".error");

    errors.forEach(function (item) {

        item.innerHTML = "";

    });

    let fields = document.querySelectorAll("input, select, textarea");

    fields.forEach(function (field) {

        field.classList.remove("errorBorder");
        field.classList.remove("successBorder");

    });

=======
const form = document.getElementById("myForm");

let wrongAttempts = 0;
let isLocked = false;

// Correct Password (for demo purpose)
const correctPassword = "Club@123";

// Submit Event
form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Clear previous messages
    clearErrors();

    if (isLocked) {
        document.getElementById("passwordError").innerHTML =
            "Password is locked. Try again after 1 minute.";
        return;
    }

    // Input Values
    let fname    = document.getElementById("fname");
    let lname    = document.getElementById("lname");
    let email    = document.getElementById("email");
    let password = document.getElementById("password");
    let category = document.getElementById("category");
    let reason   = document.getElementById("reason");

    let gender = document.querySelector('input[name="gender"]:checked');
    let clubs  = document.querySelectorAll('input[name="club"]:checked');

    let valid = true;

    // ------------------------
    // First Name Validation
    // ------------------------

    if (fname.value.trim() == "") {

        showError(fname, "fnameError", "First name is required.");
        valid = false;

    } else if (!/^[A-Za-z ]+$/.test(fname.value.trim())) {

        showError(fname, "fnameError", "Only letters are allowed.");
        valid = false;

    } else {

        showSuccess(fname);

    }

    // ------------------------
    // Last Name Validation
    // ------------------------

    if (lname.value.trim() == "") {

        showError(lname, "lnameError", "Last name is required.");
        valid = false;

    } else if (!/^[A-Za-z ]+$/.test(lname.value.trim())) {

        showError(lname, "lnameError", "Only letters are allowed.");
        valid = false;

    } else {

        showSuccess(lname);

    }

    // ------------------------
    // Email Validation
    // ------------------------

    if (email.value.trim() == "") {

        showError(email, "emailError", "Email is required.");
        valid = false;

    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {

        showError(email, "emailError", "Invalid email address.");
        valid = false;

    } else {

        showSuccess(email);

    }


    // ------------------------
    // Password Validation
    // Correct Password = Club@123
    // ------------------------

    if (password.value == "") {

        showError(password, "passwordError", "Password is required.");
        valid = false;

    } else if (password.value != correctPassword) {

        wrongAttempts++;

        showError(
            password,
            "passwordError",
            "Wrong Password! Attempt " + wrongAttempts + " of 3."
        );

        valid = false;

        if (wrongAttempts >= 3) {

            isLocked = true;

            document.getElementById("passwordError").innerHTML =
                "Too many wrong attempts. Password locked for 1 minute.";

            password.disabled = true;

            setTimeout(function () {

                isLocked = false;
                wrongAttempts = 0;
                password.disabled = false;

                document.getElementById("passwordError").innerHTML =
                    "Password unlocked. Try again.";

            }, 60000);

        }

    } else {

        wrongAttempts = 0;
        showSuccess(password);

    }

    // ------------------------
    // Gender Validation
    // ------------------------

    if (gender == null) {

        document.getElementById("genderError").innerHTML =
            "Please select your gender.";

        valid = false;

    }

    // ------------------------
    // Club Category Validation
    // ------------------------

    if (category.value == "") {

        showError(category, "categoryError", "Please select a club category.");
        valid = false;

    } else {

        showSuccess(category);

    }

    // ------------------------
    // Interested Clubs Validation
    // ------------------------

    if (clubs.length == 0) {

        document.getElementById("clubError").innerHTML =
            "Select at least one club.";

        valid = false;

    }

    // ------------------------
    // Reason Validation
    // ------------------------

    if (reason.value.trim() == "") {

        showError(reason, "reasonError", "This field is required.");
        valid = false;

    } else if (reason.value.trim().length < 20) {

        showError(reason, "reasonError", "Reason must be at least 20 characters.");
        valid = false;

    } else {

        showSuccess(reason);

    }

    // ------------------------
    // Success
    // ------------------------

    if (valid) {

        alert("Registration Submitted Successfully!");

        form.reset();

        clearErrors();

    }

});

// ==========================
// Functions
// ==========================

// Show Error
function showError(input, errorId, message) {

    input.classList.add("errorBorder");
    input.classList.remove("successBorder");

    document.getElementById(errorId).innerHTML = message;

}

// Show Success
function showSuccess(input) {

    input.classList.remove("errorBorder");
    input.classList.add("successBorder");

}

// Clear All Errors
function clearErrors() {

    let errors = document.querySelectorAll(".error");

    errors.forEach(function (item) {

        item.innerHTML = "";

    });

    let fields = document.querySelectorAll("input, select, textarea");

    fields.forEach(function (field) {

        field.classList.remove("errorBorder");
        field.classList.remove("successBorder");

    });

>>>>>>> 62ae67b8d4e82dea8bb0655bea5b8e370c684d9e
}