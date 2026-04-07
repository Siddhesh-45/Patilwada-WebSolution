function orderProduct(id) {

    ar = id.split("Order");
    id = ar[1];
    //alert(id)

    let name = document.getElementById("productName" + id).innerHTML;
    let str = document.getElementById("productPrice" + id).innerHTML.substring(1,);

    let price = str;
    let type = document.getElementById("productType" + id).innerHTML;
    let table = document.cookie.split("=")[1];
    let path = document.getElementById("productImage" + id).dataset.setbg;
    let quantity = document.getElementById("quantity" + id).value;
    alert(table)
    $.ajax({
        url: "./php/addToCart.php",
        method: "POST",
        data: {

            name: name,
            price: price,
            type: type,
            table: table,
            path: path,
            quantity: quantity

        },
        success: function (data) {

            alert(data)
        },
    });

}