var Ratings = 0;

function DisplayRating() {
    $.ajax({
        url: "./php/adminReviews.php",
        method: "POST",
        data: {
            Ratings: Ratings
        },
        success: function (data) {

            document.getElementById('idReviews').innerHTML = data;
        },
    });
}

function DisplayMesseges() {
    $.ajax({
        url: "./php/adminMesseges.php",
        method: "POST",
        data: {
            Ratings: Ratings
        },
        success: function (data) {

            document.getElementById('idMesseges').innerHTML = data;
        },
    });
}

function setDisabled(id) {
    $.ajax({
        url: "./php/adminReviewsUpdate.php",
        method: "POST",
        data: {
            modify: "1",
            id: id
        },
        success: function (data) {
            alert(data);
        },
    });
    location.reload();
}


function setEnabled(id) {
    $.ajax({
        url: "./php/adminReviewsUpdate.php",
        method: "POST",
        data: {
            modify: "2",
            id: id
        },
        success: function (data) {
            alert(data);
        },
    });
    location.reload();
}