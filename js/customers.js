let customers = load("customers");

function renderCustomers() {
  const table = document.getElementById("customerTable");
  table.innerHTML = "";
  customers.forEach((c, i) => {
    table.innerHTML += `<tr>
      <td>${c.name}</td><td>${c.phone}</td>
      <td><button class="delete-btn" onclick="delCustomer(${i})">Delete</button></td></tr>`;
  });
}

function addCustomer() {
  customers.push({
    name: c_name.value.trim(),
    phone: c_phone.value.trim()
  });
  save("customers", customers);
  renderCustomers();
}

function delCustomer(i) {
  customers.splice(i, 1);
  save("customers", customers);
  renderCustomers();
}

renderCustomers();
