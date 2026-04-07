<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");
$name=$_POST['name'];
$tableNo=$_POST['tableNo'];

$sql="UPDATE `tblorders` SET `Status`='Completed' WHERE productName='$name' AND tableNo='$tableNo'";

if ($mysqli1->query($sql) === TRUE) {
    echo "$name Order FROM Table $tableNo Completed SUCESSFULLY !";
}
else 
{
    echo "Failed to  Accept  Order !";
}
?>

