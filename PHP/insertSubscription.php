<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");


$mobNo=$_POST['mobNo'];

$sql="INSERT INTO `tblsubscribe`( `Mob_No`) VALUES ('$mobNo')";
if ($mysqli1->query($sql) === TRUE) {
    echo "Subscribed Sucessuflly!";
}
else 
{
    echo "Failed to Subscribe!";
}
?>

