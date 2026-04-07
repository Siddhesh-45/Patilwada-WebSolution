function displayDashboard() {
    $.ajax({
        url: "./php/displayEarnings.php",
        method: "POST",
        data: {

        },
        success: function (data) {
            // alert(data)
            document.getElementById("TotalEarnings").innerHTML = '<i class="fa fa-inr" aria-hidden="true"></i>' + data;
            document.getElementById("MonthEarnings").innerHTML = '<i class="fa fa-inr" aria-hidden="true"></i>' + data;

        },
    });
}





function displayRecentOrders() {

    $.ajax({
        url: "./php/displayRecentOrder.php",
        method: "POST",
        data: {},
        success: function (data) {
            // alert(data);
            const arr = JSON.parse(data);
            // alert(arr)
            for (i = 0; i < arr.length; i++) {
                let name = arr[i][0];
                let price = arr[i][1];
                let quantity = arr[i][2];
                let Status = arr[i][3];
                let tableNo = arr[i][4];

                console.log(`Adding row for order: ${name}`);
                addRows(name, price, quantity, Status, tableNo);


            }
        }
    });

}

// Function to add a new row dynamically
function addRows(name, price, quantity, Status, tableNo) {
    const table = document.getElementById("table").getElementsByTagName("tbody")[0];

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
    cell3.innerHTML = `<div class="d-flex align-items-center gap-2"><h6 class="fw-semibold mb-0 fs-4">₹  ${price}</h6></div>`;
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


