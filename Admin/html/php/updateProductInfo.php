<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");



$name=$_POST['name'];
$price=$_POST['price'];
$type=$_POST['type'];




$sql="UPDATE `tblforupdate` SET `name`='$name',`price`='$price',`type`='$type' WHERE `id`=1";

if ($mysqli1->query($sql) === TRUE) {
    echo "PRODUCT  SUCESSFULLY !";
}
else 
{
    echo "Failed to  DELETED PRODUCT SUCESSFULLY !";
}
?>

