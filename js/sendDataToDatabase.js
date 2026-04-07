var Ratings = 0;


function getNumber() {
  var mobNo = document.getElementById("txtSubscribeMobno").value;

  if (mobNo.length == 0 || mobNo == null || mobNo.length != 10) {
    alert("Subscribe Unsucess !");
  }


  $.ajax({
    url: "PHP/insertSubscription.php",
    method: "POST",
    data: {
      mobNo: mobNo
    },
    success: function (data) {
      alert(data);
    },
  });
}


function getFeedback() {
  var name = document.getElementById("txtFeedbackName").value;
  var mobNo = document.getElementById("txtFeedbackMobno").value;
  var msg = document.getElementById("txtFeedbackMsg").value;
  if (name == null || mobNo == null || msg == null || name.length == 0 || (mobNo.length >= 0 && mobNo.length < 10) || msg.length == 0) {
    document.getElementById("txtFeedbackName").style = "border-color: red;";

  }
  else {
    $.ajax({
      url: "./PHP/insertFeedback.php",
      method: "POST",
      data: {
        mobNo: mobNo,
        name: name,
        msg: msg,
        Ratings: Ratings
      },
      success: function (data) {
        alert(data);
      },
    });
  }
}

function getContact() {
  var name = document.getElementById("txtContactName").value;
  var mobNo = document.getElementById("txtContactMobno").value;
  var msg = document.getElementById("txtContactMsg").value;
  if (name == null || mobNo == null || msg == null || name.length == 0 || mobNo.length == 0 || msg.length == 0 || mobNo.length != 10) {
    alert("Contact Submission Unsucess !");
  }
  else {
    $.ajax({
      url: "./PHP/insertContact.php",
      method: "POST",
      data: {
        mobNo: mobNo,
        name: name,
        msg: msg

      },
      success: function (data) {
        alert(data);
      },
    });
  }


}
function ratingAnimation(n) {
  clearRating();
  Ratings = parseInt(n);

  if (n == 1) {
    document.getElementById("star1").style = "color: #f40097;";

  }
  else if (n == 2) {
    document.getElementById("star1").style = "color: #f40097;";
    document.getElementById("star2").style = "color: #f40097;";
  }

  else if (n == 3) {
    document.getElementById("star1").style = "color: #f40097;";
    document.getElementById("star2").style = "color: #f40097;";
    document.getElementById("star3").style = "color: #f40097;";
  }

  else if (n == 4) {
    document.getElementById("star1").style = "color: #f40097;";
    document.getElementById("star2").style = "color: #f40097;";
    document.getElementById("star3").style = "color: #f40097;";
    document.getElementById("star4").style = "color: #f40097;";

  }
  else if (n == 5) {
    document.getElementById("star1").style = "color: #f40097;";
    document.getElementById("star2").style = "color: #f40097;";
    document.getElementById("star3").style = "color: #f40097;";
    document.getElementById("star4").style = "color: #f40097;";
    document.getElementById("star5").style = "color: #f40097;";



  }


}
function clearRating() {
  document.getElementById("star1").style = "color: black;";
  document.getElementById("star2").style = "color: black;";
  document.getElementById("star3").style = "color: black;";
  document.getElementById("star4").style = "color: black;";
  document.getElementById("star5").style = "color: black;";
}

