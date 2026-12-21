// MOBILE NAVIGATION

// ===================================
// MOBILE NAVIGATION
// ===================================

document.querySelectorAll(".menu-toggle").forEach((button) => {

    button.addEventListener("click", () => {

        const nav = document.querySelector(".nav");

        const isOpen = nav.classList.toggle("open");

        button.setAttribute("aria-expanded", String(isOpen));

    });

});


// ===================================
// CONTACT FORM VALIDATION
// ===================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    // Validation rules for each field

    const fields = {

        name: {
            error: "nameError",

            validate: value => value.trim().length >= 2,

            message: "Please enter your name (at least 2 characters)."
        },

        email: {
            error: "emailError",

            validate: value =>
                /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),

            message: "Please enter a valid email address."
        },

        subject: {
            error: "subjectError",

            validate: value => value.trim().length > 0,

            message: "Please enter a subject."
        },

        message: {
            error: "messageError",

            validate: value => value.trim().length >= 10,

            message: "Please enter a message of at least 10 characters."
        }

    };


    // Function to validate individual fields

    function validateField(fieldName) {

        const input = contactForm.elements[fieldName];

        const rule = fields[fieldName];

        const errorElement =
            document.getElementById(rule.error);

        const valid = rule.validate(input.value);


        if (valid) {

            errorElement.textContent = "";

            input.classList.remove("invalid");

            input.setAttribute("aria-invalid", "false");

        } else {

            errorElement.textContent = rule.message;

            input.classList.add("invalid");

            input.setAttribute("aria-invalid", "true");

        }

        return valid;

    }


    // Check fields while the user types

    Object.keys(fields).forEach(fieldName => {

        contactForm.elements[fieldName].addEventListener("input", () => {

            validateField(fieldName);

            document.getElementById("formSuccess").textContent = "";

        });

    });


    // Validate everything before submitting

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        let formIsValid = true;


        Object.keys(fields).forEach(fieldName => {

            if (!validateField(fieldName)) {

                formIsValid = false;

            }

        });


        if (!formIsValid) {

            document.getElementById("formSuccess").textContent = "";

            const firstInvalid = contactForm.querySelector(".invalid");

            if (firstInvalid) {

                firstInvalid.focus();

            }

            return;

        }


        // Successful validation

        document.getElementById("formSuccess").textContent =
            "Thank you! Your message has passed validation.";

        contactForm.reset();


        contactForm.querySelectorAll(".invalid").forEach(input => {

            input.classList.remove("invalid");

            input.setAttribute("aria-invalid", "false");

        });

    });

}
