function DisplayRating() {
    $.ajax({
        url: "./PHP/displayFeedback.php",
        method: "POST",
        data: {

            Ratings: Ratings
        },
        success: function (data) {

            var array = data.split("|");
            // alert(array);
            // document.getElementById("Feedback").innerHTML = array;

            document.getElementById("txtFeedbackName1").innerHTML = array[0];
            document.getElementById("txtFeedbackLocation1").innerHTML = array[1];
            document.getElementById("txtFeedbackMsg1").innerHTML = array[2];
            j = parseInt(array[3]);
            for (i = 1; i <= j; i++)
                document.getElementById("feedbackRating1Star" + i).style.color = "#f40097";
            for (i = j + 1; i <= 5; i++)
                document.getElementById("feedbackRating1Star" + i).style.color = "gray";


            document.getElementById("txtFeedbackName2").innerHTML = array[4];
            document.getElementById("txtFeedbackLocation2").innerHTML = array[5];
            document.getElementById("txtFeedbackMsg2").innerHTML = array[6];
            j = parseInt(array[7]);
            for (i = 1; i <= j; i++)
                document.getElementById("feedbackRating2Star" + i).style.color = "#f40097";
            for (i = j + 1; i <= 5; i++)
                document.getElementById("feedbackRating2Star" + i).style.color = "gray";

            document.getElementById("txtFeedbackName3").innerHTML = array[8];
            document.getElementById("txtFeedbackLocation3").innerHTML = array[9];
            document.getElementById("txtFeedbackMsg3").innerHTML = array[10];
            j = parseInt(array[11]);
            for (i = 1; i <= j; i++)
                document.getElementById("feedbackRating3Star" + i).style.color = "#f40097";
            for (i = j + 1; i <= 5; i++)
                document.getElementById("feedbackRating3Star" + i).style.color = "gray";

            document.getElementById("txtFeedbackName4").innerHTML = array[12];
            document.getElementById("txtFeedbackLocation4").innerHTML = array[13];
            document.getElementById("txtFeedbackMsg4").innerHTML = array[14];
            j = parseInt(array[15]);
            for (i = 1; i <= j; i++)
                document.getElementById("feedbackRating4Star" + i).style.color = "#f40097";
            for (i = j + 1; i <= 5; i++)
                document.getElementById("feedbackRating4Star" + i).style.color = "gray";


            document.getElementById("txtFeedbackName5").innerHTML = array[16];
            document.getElementById("txtFeedbackLocation5").innerHTML = array[17];
            document.getElementById("txtFeedbackMsg5").innerHTML = array[18];
            j = parseInt(array[19]);
            for (i = 1; i <= j; i++)
                document.getElementById("feedbackRating5Star" + i).style.color = "#f40097";
            for (i = j + 1; i <= 5; i++)
                document.getElementById("feedbackRating5Star" + i).style.color = "gray";

            document.getElementById("txtFeedbackName6").innerHTML = array[20];
            document.getElementById("txtFeedbackLocation6").innerHTML = array[21];
            document.getElementById("txtFeedbackMsg6").innerHTML = array[22];
            j = parseInt(array[23]);
            for (i = 1; i <= j; i++)
                document.getElementById("feedbackRating6Star" + i).style.color = "#f40097";
            for (i = j + 1; i <= 5; i++)
                document.getElementById("feedbackRating6Star" + i).style.color = "gray";

        },
    });
}
function ratingCalc(n) {
    switch (n) {
        case 0:
            return " <span class='icon_star'  > </span ><span class='icon_star'  > </span ><span class='icon_star'  ></span > <span class='icon_star'  ></span ><span class='icon_star' style='color:#808080;=' ></span>";

            break;
        case 1:
            // return " <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span > <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span >";
            return " <span class='icon_star'  > </span ><span class='icon_star'  > </span ><span class='icon_star'  ></span > <span class='icon_star'  ></span ><span class='icon_star' style='color:#808080;=' ></span>";


            break;
        case 2:
            // return " <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span > <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span >";
            return " <span class='icon_star'  > </span ><span class='icon_star'  > </span ><span class='icon_star'  ></span > <span class='icon_star'  ></span ><span class='icon_star' style='color:#808080;=' ></span>";


            break;
        case 3:
            // return " <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span > <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span >";
            return " <span class='icon_star'  > </span ><span class='icon_star'  > </span ><span class='icon_star'  ></span > <span class='icon_star'  ></span ><span class='icon_star' style='color:#808080;=' ></span>";


            break;
        case 4:
            // return " <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span > <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span >";
            return " <span class='icon_star'  > </span ><span class='icon_star'  > </span ><span class='icon_star'  ></span > <span class='icon_star'  ></span ><span class='icon_star' style='color:#808080;=' ></span>";


            break;
        case 5:
            // return " <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span > <span class='icon_star' style'color:yellow' ></span ><span class='icon_star' style'color:yellow' ></span >";
            return " <span class='icon_star'  > </span ><span class='icon_star'  > </span ><span class='icon_star'  ></span > <span class='icon_star'  ></span ><span class='icon_star'  ></span>";


            break;
    }
}


