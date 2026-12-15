const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
const lastId   = localStorage.getItem("lastBooking");
const booking  = bookings.find(b => b.id === lastId);   // find the booking just made

const details = document.getElementById("details");

if (booking) {
  details.innerHTML = `
    <p>Thank you, <b>${booking.name}</b>! Your request has been received.</p>
    <table>
            <tr><th>Booking ID</th><td>${booking.id}</td></tr>
      <tr><th>Name</th><td>${booking.name}</td></tr>
      <tr><th>Phone</th><td>${booking.phone}</td></tr>
      <tr><th>Event</th><td>${booking.event}</td></tr>
      <tr><th>Package</th><td>${booking.package}</td></tr>
      <tr><th>Additional services</th><td>${booking.addons.length ? booking.addons.join(", ") : "None"}</td></tr>
      <tr><th>Date</th><td>${booking.date}</td></tr>
      <tr><th>Total cost</th><td>Rs ${booking.total.toLocaleString()}</td></tr>
      <tr><th>Status</th><td class="${booking.status}">${booking.status}</td></tr>
            <tr><th>Event</th><td>${booking.event}${booking.subEvent ? " - " + booking.subEvent : ""}</td></tr>
    </table>`;
} else {
  details.innerHTML = `<p>No recent booking found. <a href="book.html">Make a booking</a>.</p>`;
}