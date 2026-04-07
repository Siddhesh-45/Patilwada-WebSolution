<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");


$mobNo=$_POST['mobNo'];
$name=$_POST['name'];
$msg=$_POST['msg'];
$rating=$_POST['Ratings'];

$sql="INSERT INTO `tblfeedback`( `name`, `moNo`, `feedbackMsg`, `rating`) VALUES ('$name','$mobNo','$msg','$rating')";
f ($mysqli1->query($sql) === TRUE) {
    echo "Feedback Upload Sucessuflly!";
}
else 
{
    echo "Failed to Subscribe!";
}
?>
