<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");


$type;
$name;
$price;
$quantity;
$tableNo;
$Status;


if($mysqli1->connect_error) {
  exit('Could not connect');
}

$sql="SELECT  `productName`, `productPrice`,   `productQuantity`, `Status`,`tableNo` FROM `tblorders` WHERE `Status`='Accepted' OR `Status`='Process'OR `Status`='Completed'ORDER BY id DESC LIMIT 5";
$stmt = $mysqli1->prepare($sql);

$stmt->execute();
$stmt->store_result();
$stmt->bind_result($name, $price, $quantity,$Status,$tableNo);
 $stmt->execute();




$str=array();
$i=0;
while($stmt->fetch())
{
  $str[$i][0]=$name;
  $str[$i][1]=$price;
  $str[$i][2]=$quantity;
  $str[$i][3]=$Status;
  $str[$i][4]=$tableNo;

  $i++;

}

echo json_encode($str);

$stmt->close();

?>

             
                        
                           
                                
                            
                        
                            
                            
                            
                                
                       