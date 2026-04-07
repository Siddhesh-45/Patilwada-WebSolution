<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");



$name=$_POST['name'];


$sql="DELETE FROM `tblproducts` WHERE name='$name'";

if ($mysqli1->query($sql) === TRUE) {
    echo "PRODUCT DELETED SUCESSFULLY !";
}
else 
{
    echo "Failed to  DELETED PRODUCT SUCESSFULLY !";
}
?>

