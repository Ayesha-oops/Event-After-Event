// Read from the exact same "bookings" key that book.html writes to
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

const rowsBody = document.getElementById("rows");
const searchInput = document.getElementById("search");

function renderTable(data) {
  rowsBody.innerHTML = "";

  if (data.length === 0) {
    rowsBody.innerHTML = `<tr><td colspan="9" style="text-align:center; color:#777;">No matching bookings found.</td></tr>`;
    return;
  }

  data.forEach((booking) => {
    // Combine event and subEvent if subEvent exists
    const eventLabel = booking.subEvent 
      ? `${booking.event} (${booking.subEvent})` 
      : booking.event;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${booking.id}</strong></td>
      <td>${booking.name}</td>
      <td>${booking.phone}</td>
      <td>${eventLabel}</td>
      <td>${booking.package}</td>
      <td>Rs ${Number(booking.total).toLocaleString()}</td>
      <td>${booking.date}</td>
      <td>
        <select class="status-select" data-id="${booking.id}">
          <option value="Pending" ${booking.status === "Pending" ? "selected" : ""}>Pending</option>
          <option value="Confirmed" ${booking.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
          <option value="Completed" ${booking.status === "Completed" ? "selected" : ""}>Completed</option>
          <option value="Cancelled" ${booking.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>
      <td>
        <button class="delete-btn" data-id="${booking.id}">Delete</button>
      </td>
    `;
    rowsBody.appendChild(tr);
  });
}

// Helper to keep search results accurate after filtering or deleting
function getFilteredBookings() {
  const query = searchInput.value.toLowerCase().trim();
  return bookings.filter(b =>
    b.id.toLowerCase().includes(query) ||
    b.name.toLowerCase().includes(query) ||
    b.event.toLowerCase().includes(query) ||
    (b.subEvent && b.subEvent.toLowerCase().includes(query))
  );
}

// Live search by Name, ID, Event, or Sub-event
searchInput.addEventListener("input", () => {
  renderTable(getFilteredBookings());
});

// Update booking status and save back to "bookings"
rowsBody.addEventListener("change", (e) => {
  if (e.target.classList.contains("status-select")) {
    const bookingId = e.target.dataset.id;
    const newStatus = e.target.value;
    const target = bookings.find(b => b.id === bookingId);
    if (target) {
      target.status = newStatus;
      localStorage.setItem("bookings", JSON.stringify(bookings));
    }
  }
});

// Delete booking and save back to "bookings"
rowsBody.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const bookingId = e.target.dataset.id;
    if (confirm(`Are you sure you want to delete booking ${bookingId}?`)) {
      bookings = bookings.filter(b => b.id !== bookingId);
      localStorage.setItem("bookings", JSON.stringify(bookings));
      renderTable(getFilteredBookings());
    }
  }
});

// Initial render
renderTable(bookings);