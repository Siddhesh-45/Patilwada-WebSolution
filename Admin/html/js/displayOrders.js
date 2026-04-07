a = 0;
var tableRs1Totoal = 0;
var tableRs2Totoal = 0;
var tableRs3Totoal = 0;
var tableRs4Totoal = 0;
var tableRs5Totoal = 0;
var tableRs6Totoal = 0;
var table1 = document.getElementById("table1").getElementsByTagName("tbody")[0];
var table2 = document.getElementById("table2").getElementsByTagName("tbody")[0];
var table3 = document.getElementById("table3").getElementsByTagName("tbody")[0];
var table4 = document.getElementById("table4").getElementsByTagName("tbody")[0];
var table5 = document.getElementById("table5").getElementsByTagName("tbody")[0];
var table6 = document.getElementById("table6").getElementsByTagName("tbody")[0];


function displayOrders() {
  table2.innerHTML = `<tr>
                        <td class="border-bottom-0 fw-semibold">Total</td>
                        <td class="border-top-0"></td>
                        <td class="border-top-0">
                          <h6 class="fw-semibold mb-0 fs-4" id="table2Total">₹ 400</h6>
                        </td>
                        <td class="border-top-0">
                          <button class="btn btn-danger" aria-label="Generate Bill"
                            onclick="document.cookie=2;window.location.href='test.html'">
                            <i class="fa fa-file-invoice" aria-hidden="true"></i> Check Out
                          </button>
                        </td>
                      </tr>`;
  table3.innerHTML = `<tr>
                        <td class="border-bottom-0 fw-semibold">Total</td>
                        <td class="border-top-0"></td>
                        <td class="border-top-0">
                          <h6 class="fw-semibold mb-0 fs-4" id="table3Total">₹ 400</h6>
                        </td>
                        <td class="border-top-0">
                          <button class="btn btn-danger" aria-label="Generate Bill"
                            onclick="document.cookie=3;window.location.href='test.html'">
                            <i class="fa fa-file-invoice" aria-hidden="true"></i> Check Out
                          </button>
                        </td>
                      </tr>`;
  table4.innerHTML = `<tr>
                        <td class="border-bottom-0 fw-semibold">Total</td>
                        <td class="border-top-0"></td>
                        <td class="border-top-0">
                          <h6 class="fw-semibold mb-0 fs-4" id="table4Total">₹ 400</h6>
                        </td>
                        <td class="border-top-0">
                          <button class="btn btn-danger" aria-label="Generate Bill"
                            onclick="document.cookie=4;window.location.href='test.html'">
                            <i class="fa fa-file-invoice" aria-hidden="true"></i> Check Out
                          </button>
                        </td>
                      </tr>`;
  table5.innerHTML = `<tr>
                        <td class="border-bottom-0 fw-semibold">Total</td>
                        <td class="border-top-0"></td>
                        <td class="border-top-0">
                          <h6 class="fw-semibold mb-0 fs-4" id="table5Total">₹ 400</h6>
                        </td>
                        <td class="border-top-0">
                          <button class="btn btn-danger" aria-label="Generate Bill"
                            onclick="document.cookie=5;window.location.href='test.html'">
                            <i class="fa fa-file-invoice" aria-hidden="true"></i> Check Out
                          </button>
                        </td>
                      </tr>`;
  table6.innerHTML = `<tr>
                        <td class="border-bottom-0 fw-semibold">Total</td>
                        <td class="border-top-0"></td>
                        <td class="border-top-0">
                          <h6 class="fw-semibold mb-0 fs-4" id="table6Total">₹ 400</h6>
                        </td>
                        <td class="border-top-0">
                          <button class="btn btn-danger" aria-label="Generate Bill"
                            onclick="document.cookie=6;window.location.href='test.html'">
                            <i class="fa fa-file-invoice" aria-hidden="true"></i> Check Out
                          </button>
                        </td>
                      </tr>`;
  table1.innerHTML = `<tr>
                        <td class="border-bottom-0 fw-semibold">Total</td>
                        <td class="border-top-0"></td>
                        <td class="border-top-0">
                          <h6 class="fw-semibold mb-0 fs-4" id="table1Total">₹ 400</h6>
                        </td>
                        <td class="border-top-0">
                          <button class="btn btn-danger" aria-label="Generate Bill"
                            onclick="document.cookie=1;window.location.href='test.html'">
                            <i class="fa fa-file-invoice" aria-hidden="true"></i> Check Out
                          </button>
                        </td>
                      </tr>`;
  tableRs1Totoal = 0;
  tableRs2Totoal = 0;
  tableRs3Totoal = 0;
  tableRs4Totoal = 0;
  tableRs5Totoal = 0;
  tableRs6Totoal = 0;

  setTimeout(displayOrders, 10000)

  // alert(a)
  a++
  $.ajax({
    url: "./php/displayOrder.php",
    method: "POST",
    data: {},
    success: function (data) {
      // alert(data);
      const arr = JSON.parse(data);
      //alert(arr)
      for (i = 0; i < arr.length; i++) {
        let name = arr[i][0];
        let price = arr[i][1];
        let quantity = arr[i][2];
        let Status = arr[i][3];
        let tableNo = arr[i][4];

        console.log(`Adding row for order: ${name}`);
        addRow(name, price, quantity, Status, tableNo);
        switch (tableNo) {
          case 1:
            tableRs1Totoal += price * quantity;
            break;
          case 2:
            tableRs2Totoal += price * quantity;
            break;
          case 3:
            tableRs3Totoal += price * quantity;
            break;
          case 4:
            tableRs4Totoal += price * quantity;
            break;
          case 5:
            tableRs5Totoal += price * quantity;
            break;
          case 6:
            tableRs6Totoal += price * quantity;
            break;
        }
      }
      document.getElementById("table1Total").innerHTML = "₹ . " + tableRs1Totoal;
      document.getElementById("table2Total").innerHTML = "₹ . " + tableRs2Totoal;
      document.getElementById("table3Total").innerHTML = "₹ . " + tableRs3Totoal;
      document.getElementById("table4Total").innerHTML = "₹ . " + tableRs4Totoal;
      document.getElementById("table5Total").innerHTML = "₹ . " + tableRs5Totoal;
      document.getElementById("table6Total").innerHTML = "₹ . " + tableRs6Totoal;

    }
  });


}

// Function to add a new row dynamically
function addRow(name, price, quantity, Status, tableNo) {
  const table = document.getElementById("table" + tableNo).getElementsByTagName("tbody")[0];

  // Insert a new row before the total row (assuming the last row is the total row)
  var newRow = table.insertRow(table.rows.length - 1); // Insert before the total row

  // Create a unique ID for the row using template literals

  // Create the cells for the new row
  let cell1 = newRow.insertCell(0);
  let cell2 = newRow.insertCell(1);
  let cell3 = newRow.insertCell(2);
  let cell4 = newRow.insertCell(3);


  // Fill the cells with content
  cell1.innerHTML = `<p class="mb-0 fw-normal">${name}</p>`;
  cell2.innerHTML = `<p class="mb-0">${quantity}</p>`;
  cell3.innerHTML = `<div class="d-flex align-items-center gap-2"><h6 class="fw-semibold mb-0 fs-4">₹ . ${price}</h6></div>`;
  if (Status == "Process") {
    cell4.innerHTML = `
    <button class="btn btn-primary" aria-label="Approve product" onclick="accept('${name}', ${tableNo})">
      <i class="fa fa-check" aria-hidden="true"></i>
    </button>
    <button class="btn btn-danger" aria-label="Delete product" onclick="delete_row('${name}', ${tableNo})">
      <i class="fa fa-trash" aria-hidden="true"></i>
    </button>
  `;
  }
  else if (Status == "Completed") {
    cell4.innerHTML = ` <button class="btn btn-success" aria-label="Approve product" >
            Completed
        </button>`;
  }
  else {
    cell4.innerHTML = ` <button class="btn btn-primary" aria-label="Approve product" onclick="completed('${name}', ${tableNo})">
            COMPLETE
        </button>`;
  }




}

// Function to accept a row (e.g., approve product)
function accept(name, tableNo) {
  console.log(`Product with name: ${name} has been accepted on table ${tableNo}.`);
  $.ajax({
    url: "./php/acceptOrder.php",
    method: "POST",
    data: {
      name: name,
      tableNo: tableNo
    },
    success: function (data) {
      //alert(data);

      window.location.reload();  // Reload the page after successful deletion

    },
  });
  // You can add any logic for accepting the product here
}

// Function to delete a row
function delete_row(name, tableNo) {
  $.ajax({
    url: "./php/deleteOrder.php",
    method: "POST",
    data: {
      name: name,
      tableNo: tableNo
    },
    success: function (data) {
      //alert(data);
      window.location.reload();  // Reload the page after successful deletion
    },
  });
}
function completed(name, tableNo) {
  $.ajax({
    url: "./php/completeOrder.php",
    method: "POST",
    data: {
      name: name,
      tableNo: tableNo
    },
    success: function (data) {
      //alert(data);
      window.location.reload();  // Reload the page after successful deletion



    },
  });
}
function deleteTable(table1) {
  $.ajax({
    url: "./php/OrderComplete.php",
    method: "POST",
    data: {
      table: table1
    },
    success: function (data) {
      alert(data);
      setTimeout(window.location.reload(), 10000)

    }
  })
}