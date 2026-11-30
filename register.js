// CURRENT REGISTRATION STEP

let currentStep = 1;


// DISPLAY STEP

function showStep(step) {

    document.querySelectorAll(".form-step").forEach(
        element => element.classList.remove("active")
    );

    document.getElementById("step" + step)
        .classList.add("active");

    for (let i = 1; i <= 3; i++) {

        const indicator =
            document.getElementById("indicator" + i);

        indicator.classList.remove("active", "completed");

        if (i < step) {
            indicator.classList.add("completed");
        }

        if (i === step) {
            indicator.classList.add("active");
        }
    }

    document.getElementById("line1")
        .classList.toggle("completed", step >= 2);

    document.getElementById("line2")
        .classList.toggle("completed", step >= 3);

    currentStep = step;

    document.getElementById("registerMessage")
        .textContent = "";

}


// VALIDATE CURRENT STEP

function validateStep(step) {

    const container =
        document.getElementById("step" + step);

    const fields =
        container.querySelectorAll("input[required]");

    for (const field of fields) {

        if (!field.checkValidity()) {

            field.reportValidity();

            return false;
        }
    }

    return true;
}


// NEXT STEP

function nextStep(step) {

    if (!validateStep(step)) {
        return;
    }

    if (step === 2) {

        const selectedRole =
            document.querySelector(
                'input[name="role"]:checked'
            );

        if (!selectedRole) {

            showMessage("Please select your role.", true);

            return;
        }
    }

    showStep(step + 1);

}


// PREVIOUS STEP

function previousStep(step) {

    showStep(step - 1);

}


// PASSWORD VISIBILITY

function toggleField(id, button) {

    const input = document.getElementById(id);

    if (input.type === "password") {

        input.type = "text";

        button.textContent = "Hide";

    } else {

        input.type = "password";

        button.textContent = "Show";

    }
}


// PASSWORD STRENGTH

const password =
    document.getElementById("password");

password.addEventListener("input", function () {

    const value = password.value;

    let score = 0;

    if (value.length >= 8) score++;

    if (/[A-Z]/.test(value)) score++;

    if (/[a-z]/.test(value)) score++;

    if (/[0-9]/.test(value)) score++;

    if (/[^A-Za-z0-9]/.test(value)) score++;

    const bar =
        document.getElementById("strengthBar");

    const text =
        document.getElementById("strengthText");

    const percentage = score * 20;

    bar.style.width = percentage + "%";

    const labels = [
        "Enter a password",
        "Very weak",
        "Weak",
        "Fair",
        "Good",
        "Strong"
    ];

    text.textContent = labels[score];

});


// SHOW MESSAGE

function showMessage(message, error = false) {

    const element =
        document.getElementById("registerMessage");

    element.textContent = message;

    element.style.color =
        error ? "#d9534f" : "#087f8c";

}


// FINAL REGISTRATION

document.getElementById("registerForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (currentStep !== 3) {
        return;
    }

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const terms =
        document.getElementById("terms").checked;

    if (password.length < 8) {

        showMessage(
            "Password must contain at least 8 characters.",
            true
        );

        return;
    }

    if (password !== confirmPassword) {

        showMessage(
            "Passwords do not match.",
            true
        );

        return;
    }

    if (!terms) {

        showMessage(
            "Please accept the terms and conditions.",
            true
        );

        return;
    }

    showMessage(
        "Registration form validated! Backend integration is required to create your account."
    );

});