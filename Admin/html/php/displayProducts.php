<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");


$type;
$name;
$price;
$id;
$imagepath;
$name=$_POST['name'];

if($mysqli1->connect_error) {
  exit('Could not connect');
}

$sql = "SELECT `id`, `name`, `price`, `type`, `imagepath` FROM `tblproducts` WHERE `type`='$name'";

$stmt = $mysqli1->prepare($sql);

$stmt->execute();
$stmt->store_result();
$stmt->bind_result($id,$name, $price, $type, $imagepath);
 $stmt->execute();




$str=array([1,2,3,4],[1,2,3,4]);
$i=0;
while($stmt->fetch())
{
  $str[$i][0]=$name;
  $str[$i][1]=$price;
  $str[$i][2]=$type;
  $str[$i][3]=$imagepath;
  $i++;

}

echo json_encode($str);

$stmt->close();

?>

             
                        
                           
                                
                            
                        
                            
                            
                            
                                
                       