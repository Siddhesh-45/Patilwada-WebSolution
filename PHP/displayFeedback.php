<?php
$mysqli1 = new mysqli("localhost", "root","", "bakery");
$moNo;
$name;
$feedbackMsg;
$rating;
$id;
$isDisabled;


if($mysqli1->connect_error) {
  exit('Could not connect');
}


$sql = "SELECT * FROM tblfeedback WHERE isDisabled = 'No' ORDER BY id DESC LIMIT 6";



$stmt = $mysqli1->prepare($sql);

$stmt->execute();
$stmt->store_result();
$stmt->bind_result($id, $name, $moNo, $feedbackMsg, $rating, $isDisabled);
$stmt->execute();

    

      $array=""; 

while($stmt->fetch())
{


   $array.= $name."|";
   $array.= $moNo."|";
   $array.= $feedbackMsg."|";
   $array.=$rating."|";

}echo $array;

$stmt->close();

?>
