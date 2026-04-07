showallBody = document.getElementById("showallBody");
Ratings = 1
var arr = '';
function displayProducts(name) {
    for (i = 1; i <= 60; i++)
        document.getElementById("product" + i).style.display = "block";

    $.ajax({
        url: "./php/displayProducts.php",
        method: "POST",
        data: {
            name: name
        },
        success: function (data) {

            //alert(data);
            arr = JSON.parse(data);

            for (i = 0; i < arr.length; i++) {
                for (j = 0; j < 4; j++) {
                    let name = document.getElementById("productName" + (i + 1));
                    let price = document.getElementById("productPrice" + (i + 1));
                    let type = document.getElementById("productType" + (i + 1));
                    let path = document.getElementById("productImage" + (i + 1));
                    switch (j) {
                        case 0:
                            name.innerHTML = arr[i][j];
                            break;
                        case 1:
                            price.innerHTML = "₹" + arr[i][j];
                            break;
                        case 2:
                            type.innerHTML = arr[i][j];
                            break;
                        case 3:

                            path.dataset.setbg = "./Admin/html/" + arr[i][j];
                            path.style.backgroundImage = "url(./Admin/html/" + arr[i][j] + ")";


                            break;

                    }
                }
            }
            for (i = arr.length + 1; i <= 60; i++)
                document.getElementById("product" + i).style.display = "none";


        },
    });
}

//DELETE PRODUCT

function deleteProduct(id) {
    ar = id.split("Del");
    id = ar[1];
    //alert(id);
    let name = document.getElementById("productName" + id).innerHTML;
    $.ajax({
        url: "./php/deleteProduct.php",
        method: "POST",
        data: {
            name: name
        },
        success: function (data) {

            alert(data)
            window.location.reload();
        },
    });



}
//UPDATE PRODUCT
function updateProduct(id) {
    ar = id.split("Mod");
    id = ar[1];
    //alert(id)

    let name = document.getElementById("productName" + id).innerHTML;
    let str = document.getElementById("productPrice" + id).innerHTML.substring(1,);

    let price = str;
    let type = document.getElementById("productType" + id).innerHTML;
    $.ajax({
        url: "./php/updateProductInfo.php",
        method: "POST",
        data: {
            name: name,
            price: price,
            type: type

        },
        success: function (data) {

            //alert(data)
        },
    });


    window.location.replace("/bakersboundary/admin/html/modify.html")


}