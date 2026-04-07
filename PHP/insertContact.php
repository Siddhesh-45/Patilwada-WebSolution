<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");


$mobNo=$_POST['mobNo'];
$name=$_POST['name'];
$msg=$_POST['msg'];


$sql="INSERT INTO `tblcontact`( `name`, `moNo`, `contactMsg`) VALUES ('$name','$mobNo','$msg')";
if ($mysqli1->query($sql) === TRUE) {
    echo "Subscribed Sucessuflly!";
}
else 
{
    echo "Failed to Subscribe!";
}
?>

