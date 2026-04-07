<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");

$filename=$_FILES["uploadFile"]["name"];
$tempname=$_FILES["uploadFile"]["tmp_name"];
$folder="foodImages/".$filename;

 $name=$_POST['NameTextInput'];
 $price=$_POST['PriceNumberInput'];
 $type=$_POST['ProductType'];
 $path="php/".$folder;

$sql="INSERT INTO `tblproducts`( `name`, `price`, `type`, `imagepath`) VALUES ('$name','$price','$type','$path')";
if ($mysqli1->query($sql) === TRUE) {
move_uploaded_file($tempname,$folder);

    echo "Item Added Sucessuflly!";
}
else 
{
    echo "Failed to add Item!";
}

?>

