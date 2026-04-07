function search(searchValue) {
    for (i = 1; i <= 60; i++)
        document.getElementById("product" + i).style.display = "block";

    //searchValue = document.getElementById("textInput").value;
    //alert(searchValue)

    $.ajax({
        url: "./php/retriveForSearch.php",
        method: "POST",
        data: {

        },
        success: function (data) {

            // alert(data);
            arr = JSON.parse(data);
            var arr1 = new Array();
            re = RegExp(searchValue, "im");
            // alert(arr.length)

            for (i = 0; i < arr.length; i++) {
                for (j = 0; j < 3; j++) {
                    var test = arr[i][j].toString();
                    if (test.match(re)) {
                        arr1.push(arr[i]);
                        break;
                    }
                }
            }

            for (i = 0; i < arr1.length; i++) {
                for (j = 0; j < 4; j++) {
                    let name = document.getElementById("productName" + (i + 1));
                    let price = document.getElementById("productPrice" + (i + 1));
                    let type = document.getElementById("productType" + (i + 1));
                    let path = document.getElementById("productImage" + (i + 1));
                    switch (j) {
                        case 0:
                            name.innerHTML = arr1[i][j];
                            break;
                        case 1:
                            price.innerHTML = "₹" + arr1[i][j];
                            break;
                        case 2:
                            type.innerHTML = arr1[i][j];
                            break;
                        case 3:

                            path.dataset.setbg = "./admin/html/" + arr1[i][j];
                            path.style.backgroundImage = "url(./admin/html/" + arr1[i][j] + ")";


                            break;

                    }
                }
            }
            for (i = arr1.length + 1; i <= 60; i++)
                document.getElementById("product" + i).style.display = "none";


        },
    });
}
