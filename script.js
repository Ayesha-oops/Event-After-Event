
// Available Events
const eventOptions = {
    Wedding: ["Mehndi", "Baraat", "Reception"],

    Birthday: [
        "Kids' Birthday",
        "Adult Birthday",
        "Surprise Birthday"
    ],

    Corporate: [
        "Conference",
        "Seminar",
        "Product Launch"
    ],

    Social: [
        "Engagement",
        "Anniversary",
        "Graduation Party"
    ]
};


// Get Customize Form Elements
const eventType = document.getElementById("eventType");
const eventName = document.getElementById("eventName");


// Update Event Options
function updateEventOptions(selectedType, selectedEvent) {

    if (!eventName || !eventType) {
        return;
    }

    eventName.innerHTML =
        '<option value="">Select your event</option>';

    const options = eventOptions[selectedType] || [];

    options.forEach(function(event) {

        const option = document.createElement("option");

        option.value = event;
        option.textContent = event;

        eventName.appendChild(option);
    });

    if (selectedEvent && options.includes(selectedEvent)) {
        eventName.value = selectedEvent;
    }
}


// Change Events When Category Changes
if (eventType && eventName) {

    eventType.addEventListener("change", function() {

        updateEventOptions(eventType.value, "");

    });


    // Read Information from URL
    const parameters = new URLSearchParams(window.location.search);

    const category = parameters.get("type");
    const selectedEvent = parameters.get("event");


    // Automatically Select the Event
    if (category && eventOptions[category]) {

        eventType.value = category;

        updateEventOptions(category, selectedEvent);
    }
}


// Explore Event Category Buttons
const selectionButtons = document.querySelectorAll(".select-event");

selectionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const type = button.getAttribute("data-type");
        const selectedEvent = button.getAttribute("data-event");


        // If an individual event is selected
        if (type && selectedEvent) {

            window.location.href =
                "customize.html?type=" + encodeURIComponent(type) +
                "&event=" + encodeURIComponent(selectedEvent);

        }

        // If only an event category is selected
        else if (type === "Wedding") {

            window.location.href = "wedding.html";

        }

        else if (type === "Birthday") {

            window.location.href = "birthdays.html";

        }

        else if (type === "Corporate") {

            window.location.href = "corporate.html";

        }

        else if (type === "Social") {

            window.location.href = "social.html";

        }

    });

});


// Customize Event Form
const customizeForm = document.getElementById("customizeForm");

if (customizeForm) {

    customizeForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // Get Form Values
        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        const category = document.getElementById("eventType").value;

        const selectedEvent = document.getElementById("eventName").value;

        const date = document.getElementById("eventDate").value;

        const message = document.getElementById("formMessage");


        // Check Required Fields
        if (name === "" || email === "" ||
            category === "" || selectedEvent === "" || date === "") {

            message.style.color = "red";
            message.textContent = "Please complete all required fields.";

            return;
        }


        // Check Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            message.style.color = "red";
            message.textContent = "Please enter a valid email address.";

            return;
        }


        // Check Event Date
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const chosenDate = new Date(date + "T00:00:00");

        if (chosenDate < today) {

            message.style.color = "red";
            message.textContent = "Please select today or a future date.";

            return;
        }


        // Get Additional Services
        const selectedServices =
            document.querySelectorAll('input[name="extra"]:checked');

        let services = [];

        selectedServices.forEach(function(service) {

            services.push(service.value);

        });


        // Display Success Message
        message.style.color = "green";

        message.textContent =
            "Thank you, " + name +
            "! Your customization request has been completed on this demo page.";

        alert("Your request has been checked successfully!");

    });

}
