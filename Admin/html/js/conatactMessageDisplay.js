var Ratings = 0;

function DisplayRating() {
    $.ajax({
        url: "./php/aminMessage.php",
        method: "POST",
        data: {
            Ratings: Ratings
        },
        success: function (data) {

            document.getElementById('idMesseges').innerHTML = data;
        },
    });
}



