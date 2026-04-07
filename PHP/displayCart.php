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

$sql="SELECT `productName`, `productPrice`, `productQuantity` FROM `tblorders` WHERE `tableNo`='$tableNo' AND (`Status`='Completed' OR `Status`='Accepted')";
$stmt = $mysqli1->prepare($sql);

$stmt->execute();
$stmt->store_result();
$stmt->bind_result($name, $price, $quantity);
 $stmt->execute();




//$str=array([1,2,3,4,5],[1,2,3,4,5]);
$str=array([]);

$i=0;
while($stmt->fetch())
{
  $str[$i][0]=$name;
  $str[$i][1]=$price;
  $str[$i][2]=$quantity;
 

  $i++;

}

echo json_encode($str);

$stmt->close();

?>

             
                        
                           
                                
                            
                        
                            
                            
                            
                                
                       