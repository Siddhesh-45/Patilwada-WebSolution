<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");



$name;
$price;
$type;

if($mysqli1->connect_error) {
  exit('Could not connect');
}

$sql = "SELECT `name`, `price`, `type` FROM `tblforupdate` WHERE `id`=1;";

$stmt = $mysqli1->prepare($sql);

$stmt->execute();
$stmt->store_result();
$stmt->bind_result( $name, $price, $type);
 $stmt->execute();



$i=0;

while($stmt->fetch())
{
   echo $name."|".$price."|".$type;
}



$stmt->close();

?>
