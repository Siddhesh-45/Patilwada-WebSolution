

var tableRs6Totoal = 0;
function displayOrderForBill() {
    table = parseInt(document.cookie);
    $.ajax({
        url: "./php/displayOrderForBill.php",
        method: "POST",
        data: {
            table: table
        },
        success: function (data) {
            // alert(data);
            const arr = JSON.parse(data);
            // alert(arr)
            for (i = 0; i < arr.length; i++) {
                let name = arr[i][0];
                let price = arr[i][1];
                let quantity = arr[i][2];


                console.log(`Adding row for order: ${name}`);
                addRow(name, price, quantity);

                tableRs6Totoal += price * quantity;

            }

            document.getElementById("total").innerHTML = "₹ . " + tableRs6Totoal;

        }
    });

}

// Function to add a new row dynamically
function addRow(name, price, quantity) {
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
    cell3.innerHTML = `<div class="d-flex align-items-center gap-2"><h6 class="fw-semibold mb-0 fs-4">₹ . ${price}</h6></div>`;
    total = quantity * price;
    cell4.innerHTML = `${total} `;
}

function printTbl(btn) {
    btn.style.display = "none";

    window.print()



    setTimeout(window.location.replace("./list.html"), 10000)
}





