let rooms = load("rooms");

function renderRooms() {
  const table = document.getElementById("roomTable");
  table.innerHTML = "";
  rooms.forEach((r, i) => {
    table.innerHTML += `<tr>
      <td>${r.number}</td><td>${r.type}</td>
      <td><button class="delete-btn" onclick="delRoom(${i})">Delete</button></td></tr>`;
  });
}

function addRoom() {
  rooms.push({
    number: r_number.value.trim(),
    type: r_type.value
  });
  save("rooms", rooms);
  renderRooms();
}

function delRoom(i) {
  rooms.splice(i, 1);
  save("rooms", rooms);
  renderRooms();
}

renderRooms();
