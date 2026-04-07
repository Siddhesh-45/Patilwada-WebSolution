<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");

$tableNo=$_POST['table'];

$sql="DELETE FROM `tblorders` WHERE  tableNo='$tableNo'";

if ($mysqli1->query($sql) === TRUE) {
    echo " Table No:  $tableNo   SUCESSFULLY CheckOut !";
}
else 
{
    echo "Failed to  SUCESSFULLY CheckOut!";
}
?>

