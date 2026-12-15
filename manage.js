// ---------- Get bookings from Local Storage ----------
function getBookings() {
  var data = localStorage.getItem("bookings");

  // first time: nothing saved, so make 15 sample bookings
  if (data === null) {
    var samples = makeSamples();
    saveBookings(samples);
    return samples;
  }
  return JSON.parse(data);
}

// ---------- Save bookings to Local Storage ----------
function saveBookings(list) {
  localStorage.setItem("bookings", JSON.stringify(list));
}

// ---------- Make 15 sample bookings ----------
function makeSamples() {
  var names = ["Ali Raza", "Sara Khan", "Hina Malik", "Bilal Ahmed", "Zoya Shah",
               "Usman Tariq", "Mahnoor Ali", "Hamza Iqbal", "Fatima Noor", "Daniyal Khan",
               "Iqra Saleem", "Faizan Ahmed", "Anum Riaz", "Saad Hussain", "Laiba Farooq"];
  var events = ["Wedding", "Birthday", "Corporate", "Social"];
  var packages = ["Basic", "Standard", "Premium"];
  var statuses = ["Pending", "Approved", "Cancelled"];

  var list = [];
  for (var i = 0; i < names.length; i++) {
    var booking = {
      id: "BK" + (1001 + i),
      name: names[i],
      phone: "03001234567",
      event: events[i % 4],
      package: packages[i % 3],
      total: 50000 + i * 10000,
      date: "2026-12-" + (10 + i),
      status: statuses[i % 3]
    };
    list.push(booking);
  }
  return list;
}

// ---------- Show the table ----------
function showBookings() {
  var list = getBookings();
  var search = document.getElementById("search").value.toLowerCase();
  var html = "";

  for (var i = 0; i < list.length; i++) {
    var b = list[i];

    // text we search in
    var text = (b.id + " " + b.name + " " + b.event).toLowerCase();

    // show this row only if it matches the search
    if (text.indexOf(search) !== -1) {
      html = html + "<tr>";
      html = html + "<td>" + b.id + "</td>";
      html = html + "<td>" + b.name + "</td>";
      html = html + "<td>" + b.phone + "</td>";
      html = html + "<td>" + b.event + "</td>";
      html = html + "<td>" + b.package + "</td>";
      html = html + "<td>Rs " + b.total + "</td>";
      html = html + "<td>" + b.date + "</td>";
      html = html + "<td class='" + b.status + "'>" + b.status + "</td>";
      html = html + "<td>";
      html = html + "<button onclick='approveBooking(" + i + ")'>Approve</button> ";
      html = html + "<button onclick='cancelBooking(" + i + ")'>Cancel</button> ";
      html = html + "<button class='delete' onclick='deleteBooking(" + i + ")'>Delete</button>";
      html = html + "</td>";
      html = html + "</tr>";
    }
  }

  if (html === "") {
    html = "<tr><td colspan='9'>No bookings found.</td></tr>";
  }

  document.getElementById("rows").innerHTML = html;
}

// ---------- Approve ----------
function approveBooking(i) {
  var list = getBookings();
  list[i].status = "Approved";
  saveBookings(list);
  showBookings();
}

// ---------- Cancel ----------
function cancelBooking(i) {
  var list = getBookings();
  list[i].status = "Cancelled";
  saveBookings(list);
  showBookings();
}

// ---------- Delete one booking ----------
function deleteBooking(i) {
  var sure = confirm("Delete this booking?");
  if (sure === true) {
    var list = getBookings();
    list.splice(i, 1);          // remove 1 item at position i
    saveBookings(list);
    showBookings();
  }
}

// ---------- Delete all bookings ----------
function deleteAll() {
  var sure = confirm("Delete ALL bookings?");
  if (sure === true) {
    saveBookings([]);
    showBookings();
  }
}

// ---------- Bring back the sample bookings ----------
function restoreSamples() {
  saveBookings(makeSamples());
  showBookings();
}

// ---------- Run when the page opens, and when typing in search ----------
document.getElementById("search").addEventListener("keyup", showBookings);
showBookings();