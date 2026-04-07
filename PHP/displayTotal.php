<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");


$type;
$name;
$price;
$quantity;
$tableNo=$_POST['table'];

$Status;


if($mysqli1->connect_error) {
  exit('Could not connect');
}

$sql="SELECT  `productPrice`, `productQuantity` FROM `tblorders` WHERE `tableNo`='$tableNo' AND `Status`='Completed'OR `Status`='Accepted'";
$stmt = $mysqli1->prepare($sql);

$stmt->execute();
$stmt->store_result();
$stmt->bind_result( $price, $quantity);
 $stmt->execute();

$i=0;
while($stmt->fetch())
{
  $i=$i+($price*$quantity);

}

echo $i;

$stmt->close();

?>

             
                        
                           
                                
                            
                        
                            
                            
                            
                                
                       
