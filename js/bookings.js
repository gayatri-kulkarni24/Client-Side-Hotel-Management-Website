let bookings = load("bookings");

function renderBookings() {
  const table = document.getElementById("bookingTable");
  table.innerHTML = "";
  bookings.forEach((b, i) => {
    table.innerHTML += `<tr>
      <td>${b.name}</td><td>${b.room}</td><td>${b.checkin}</td><td>${b.checkout}</td>
      <td><button class="delete-btn" onclick="delBooking(${i})">Delete</button></td></tr>`;
  });
}

function addBooking() {
  bookings.push({
    name: b_name.value.trim(),
    room: b_room.value.trim(),
    checkin: b_checkin.value,
    checkout: b_checkout.value
  });
  save("bookings", bookings);
  renderBookings();
}

function delBooking(i) {
  bookings.splice(i, 1);
  save("bookings", bookings);
  renderBookings();
}

renderBookings();
