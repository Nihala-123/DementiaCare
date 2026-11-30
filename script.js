
// =====================================
// DEMENTIACARE LOGIN JAVASCRIPT
// =====================================

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const loginMessage = document.getElementById("loginMessage");

const forgotPassword = document.getElementById("forgotPassword");

const rememberCheckbox = document.getElementById("remember");

// =====================================
// SHOW / HIDE PASSWORD
// =====================================

togglePassword.addEventListener("click", function () {

    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

    togglePassword.textContent = isHidden ? "Hide" : "Show";

    togglePassword.setAttribute(
        "aria-label",
        isHidden ? "Hide password" : "Show password"
    );

    togglePassword.setAttribute(
        "aria-pressed",
        String(isHidden)
    );

});

// =====================================
// DISPLAY MESSAGES
// =====================================

function showMessage(message, type) {

    loginMessage.textContent = message;

    loginMessage.style.color =
        type === "error" ? "#d9534f" : "#087f8c";

}

// =====================================
// EMAIL VALIDATION
// =====================================

function validateEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}

// =====================================
// LOGIN FORM
// =====================================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    const password = passwordInput.value;

    if (!email || !password) {

        showMessage(
            "Please enter your email address and password.",
            "error"
        );

        return;
    }

    if (!validateEmail(email)) {

        showMessage(
            "Please enter a valid email address.",
            "error"
        );

        emailInput.focus();

        return;
    }

    showMessage(
        "Your details have been entered successfully. Backend authentication is not connected yet.",
        "success"
    );

});

// =====================================
// FORGOT PASSWORD
// =====================================

forgotPassword.addEventListener("click", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email) {

        showMessage(
            "Please enter your email address first.",
            "error"
        );

        emailInput.focus();

        return;
    }

    if (!validateEmail(email)) {

        showMessage(
            "Please enter a valid email address.",
            "error"
        );

        emailInput.focus();

        return;
    }

    showMessage(
        "Password recovery will be available after backend integration.",
        "success"
    );

});

// =====================================
// REMEMBER ME
// =====================================

rememberCheckbox.addEventListener("change", function () {

    console.log(
        rememberCheckbox.checked
            ? "Remember me selected."
            : "Remember me not selected."
    );

});

// =====================================
// CLEAR MESSAGES ON INPUT
// =====================================

emailInput.addEventListener("input", function () {

    loginMessage.textContent = "";

});

passwordInput.addEventListener("input", function () {

    loginMessage.textContent = "";

});


// =====================================
// DEMENTIACARE REGISTRATION
// =====================================

const registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    const fullName =
        document.getElementById("fullName");

    const registerEmail =
        document.getElementById("registerEmail");

    const phone =
        document.getElementById("phone");

    const role =
        document.getElementById("role");

    const registerPassword =
        document.getElementById("registerPassword");

    const confirmPassword =
        document.getElementById("confirmPassword");

    const terms =
        document.getElementById("terms");

    const registerMessage =
        document.getElementById("registerMessage");

    // SHOW / HIDE PASSWORD

    document.querySelectorAll(
        ".register-card .toggle-password"
    ).forEach(button => {

        button.addEventListener("click", function () {

            const target = document.getElementById(
                this.dataset.target
            );

            const isHidden =
                target.type === "password";

            target.type =
                isHidden ? "text" : "password";

            this.textContent =
                isHidden ? "Hide" : "Show";

            this.setAttribute(
                "aria-label",
                isHidden ? "Hide password" : "Show password"
            );

        });

    });

    // PASSWORD STRENGTH

    const strengthBar =
        document.getElementById("strengthBar");

    const strengthText =
        document.getElementById("strengthText");

    registerPassword.addEventListener("input", function () {

        const password = this.value;

        let score = 0;

        if (password.length >= 8) score++;

        if (/[A-Z]/.test(password)) score++;

        if (/[0-9]/.test(password)) score++;

        if (/[^A-Za-z0-9]/.test(password)) score++;

        const levels = [
            { width: "0%", text: "Password strength", color: "transparent" },
            { width: "25%", text: "Weak password", color: "#dc6262" },
            { width: "50%", text: "Fair password", color: "#e6a23c" },
            { width: "75%", text: "Good password", color: "#35a7a0" },
            { width: "100%", text: "Strong password", color: "#16866c" }
        ];

        const level = levels[score];

        strengthBar.style.width = level.width;

        strengthBar.style.backgroundColor = level.color;

        strengthText.textContent = level.text;

    });

    // REGISTRATION SUBMISSION

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            const phoneDigits =
                phone.value.replace(/\D/g, "");

            if (fullName.value.trim().length < 2) {

                registerMessage.textContent =
                    "Please enter your full name.";

                registerMessage.style.color = "#d9534f";

                fullName.focus();

                return;
            }

            if (!emailPattern.test(registerEmail.value.trim())) {

                registerMessage.textContent =
                    "Please enter a valid email address.";

                registerMessage.style.color = "#d9534f";

                registerEmail.focus();

                return;
            }

            if (phoneDigits.length < 10 ||
                phoneDigits.length > 15) {

                registerMessage.textContent =
                    "Please enter a valid phone number.";

                registerMessage.style.color = "#d9534f";

                phone.focus();

                return;
            }

            if (!role.value) {

                registerMessage.textContent =
                    "Please select your account type.";

                registerMessage.style.color = "#d9534f";

                role.focus();

                return;
            }

            if (registerPassword.value.length < 8) {

                registerMessage.textContent =
                    "Password must contain at least 8 characters.";

                registerMessage.style.color = "#d9534f";

                registerPassword.focus();

                return;
            }

            if (registerPassword.value !==
                confirmPassword.value) {

                registerMessage.textContent =
                    "Passwords do not match.";

                registerMessage.style.color = "#d9534f";

                confirmPassword.focus();

                return;
            }

            if (!terms.checked) {

                registerMessage.textContent =
                    "Please accept the Terms and Conditions.";

                registerMessage.style.color = "#d9534f";

                terms.focus();

                return;
            }

            registerMessage.textContent =
                "Your details are valid! Connect the backend to create your account.";

            registerMessage.style.color = "#087f8c";

        }
    );

}