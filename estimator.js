const eventFunctions = {
  Wedding:   ["Mehndi", "Barat", "Reception"],
  Birthday:  ["Kids Party", "Surprise Party", "Milestone Birthday"],
  Corporate: ["Conference", "Seminar", "Product Launch"],
  Social:    ["Family Gathering", "Engagement", "Farewell Party"]
};

// Base prices per package (adjust these to fit your pricing model)
const packageRates = {
  Basic: 50000,
  Standard: 100000,
  Premium: 200000
};

const eventSelect = document.getElementById("event");
const subfunctionSelect = document.getElementById("subfunction");
const packageSelect = document.getElementById("package");
const calcBtn = document.getElementById("calcBtn");
const resultDiv = document.getElementById("result");

// Populate the second dropdown based on the first dropdown's selection
function updateSubfunctions() {
  const selectedEvent = eventSelect.value;
  const options = eventFunctions[selectedEvent] || [];

  subfunctionSelect.innerHTML = "";
  options.forEach(func => {
    const option = document.createElement("option");
    option.value = func;
    option.textContent = func;
    subfunctionSelect.appendChild(option);
  });
}

// Calculate total budget
function calculateBudget() {
  const selectedPackage = packageSelect.value;
  let total = packageRates[selectedPackage] || 0;

  // Add checked additional services
  const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
  checkboxes.forEach(box => {
    total += Number(box.value);
  });

  resultDiv.textContent = `Estimated Total: Rs ${total.toLocaleString()}`;
}

// Event listeners
eventSelect.addEventListener("change", updateSubfunctions);
calcBtn.addEventListener("click", calculateBudget);

// Initialize dropdown on page load
updateSubfunctions();