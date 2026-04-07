<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");



 $name=$_POST['name'];
 $price=$_POST['price'];
 $type=$_POST['type'];
 $table=$_POST['table'];
 $path=$_POST['path'];
 $quantity=$_POST['quantity'];

 

$sql="INSERT INTO `tblorders`( `productName`, `productPrice`, `productType`, `productPath`, `productQuantity`, `tableNo`) VALUES ('$name','$price','$type','$path','$quantity','$table')";
if ($mysqli1->query($sql) === TRUE) {


    echo "Item Added to cart";
}
else 
{
    echo "Failed to add Item!";
}
$sql1="UPDATE `tblproducts` SET `sales`=`sales`+('$price'*'$quantity') WHERE `name`='$name'";
if ($mysqli1->query($sql1) === TRUE) {
    echo "Item Sale Updated";
}
else 
{
    echo "Failed to add Item!";
}
?>

