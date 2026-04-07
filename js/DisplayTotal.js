function DisplayTotal() {
    table = parseInt(document.cookie.split("=")[1]);
    $.ajax({
        url: "./php/displayTotal.php",
        method: "POST",
        data: {
            table: table
        },
        success: function (data) {

            cartTotal = document.getElementById("cartTotal").innerHTML += data
            cartTotal = document.getElementById("cartTotal1").innerHTML += data

        }
    });
}