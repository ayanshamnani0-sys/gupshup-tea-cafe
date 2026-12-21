// ===== JavaScript for Gupshup Tea Café =====

// ---------- 1. TODAY'S SPECIAL (content modification) ----------

// Get the button and the paragraph from the page (DOM)
const specialBtn = document.getElementById("special-btn");
const specialText = document.getElementById("special-text");

// A list of specials, one for each day of the week (0 = Sunday)
const specials = [
    "Sunday: Family Deal - 4 Doodh Patti + 4 Samosas for Rs. 800",
    "Monday: Monday Blues Fix - Karak Chai + Bun Kebab for Rs. 320",
    "Tuesday: Pink Tuesday - Kashmiri Chai at Rs. 200 only",
    "Wednesday: Midweek Combo - any Chai + 2 Samosas for Rs. 200",
    "Thursday: Student Day - 20% off with your student card",
    "Friday: Friday Night Gupshup - free Samosa with every Karak Chai",
    "Saturday: Weekend Special - Bun Kebab + Doodh Patti for Rs. 300"
];

// When the button is clicked, show the special for today
specialBtn.addEventListener("click", function () {
    const today = new Date().getDay();       // gives a number from 0 to 6
    specialText.textContent = specials[today];
    specialText.style.fontWeight = "bold";
    specialText.style.color = "#b5651d";
});


// ---------- 2. CONTACT FORM VALIDATION ----------

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
    // Stop the form from refreshing the page
    event.preventDefault();

    // Get the input boxes
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    // Get the places where error messages are shown
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const successMsg = document.getElementById("success-msg");

    // Clear old messages first
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";
    nameInput.classList.remove("input-error");
    emailInput.classList.remove("input-error");
    messageInput.classList.remove("input-error");

    let isValid = true;

    // Check the name
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        nameInput.classList.add("input-error");
        isValid = false;
    }

    // Check the email (it must have @ and a dot after it)
    const email = emailInput.value.trim();
    if (email === "") {
        emailError.textContent = "Please enter your email.";
        emailInput.classList.add("input-error");
        isValid = false;
    } else if (email.indexOf("@") < 1 || email.lastIndexOf(".") < email.indexOf("@") + 2) {
        emailError.textContent = "Please enter a valid email, like ali@gmail.com";
        emailInput.classList.add("input-error");
        isValid = false;
    }

    // Check the message (at least 10 characters)
    if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message should be at least 10 characters.";
        messageInput.classList.add("input-error");
        isValid = false;
    }

    // If everything is correct, show a thank-you message and clear the form
    if (isValid) {
        successMsg.textContent = "Thank you, " + nameInput.value.trim() + "! We will get back to you soon.";
        form.reset();
    }
});
