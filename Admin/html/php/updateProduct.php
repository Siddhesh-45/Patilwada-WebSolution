<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");

$filename=$_FILES["uploadFile"]["name"];
$tempname=$_FILES["uploadFile"]["tmp_name"];
$folder="foodImages/".$filename;

 $name=$_POST['NameTextInput'];
 $Oldname=$_POST['OldNameTextInput'];

 $price=$_POST['PriceNumberInput'];
 $type=$_POST['ProductType'];
 $path="./php/".$folder;
if($filename==""){
$sql="UPDATE `tblproducts` SET `name`='$name',`price`='$price',`type`='$type' WHERE `name`='$Oldname'";
if ($mysqli1->query($sql) === TRUE) {
move_uploaded_file($tempname,$folder);

    echo "Item Updated Sucessuflly!";
}
else 
{
    echo "Failed to update Item!";
}
}
else{
    $sql="UPDATE `tblproducts` SET `name`='$name',`price`='$price',`type`='$type',`imagepath`='$path' WHERE `name`='$Oldname'";

if ($mysqli1->query($sql) === TRUE) {

move_uploaded_file($tempname,$folder);
    echo "Item Added Sucessuflly!";
}
else 
{
    echo "Failed to add Item!";
}
}
?>

