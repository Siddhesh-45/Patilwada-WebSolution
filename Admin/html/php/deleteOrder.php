<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");
$name=$_POST['name'];
$tableNo=$_POST['tableNo'];

$sql="DELETE FROM `tblorders` WHERE productName='$name' AND tableNo='$tableNo'";

if ($mysqli1->query($sql) === TRUE) {
    echo "$name Order FROM $tableNo DELETED SUCESSFULLY !";
}
else 
{
    echo "Failed to  DELETED PRODUCT SUCESSFULLY !";
}
?>

