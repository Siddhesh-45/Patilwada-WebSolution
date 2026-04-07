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

$sql = "SELECT * FROM tblfeedback ORDER BY id DESC LIMIT 10";

$stmt = $mysqli1->prepare($sql);

$stmt->execute();
$stmt->store_result();
$stmt->bind_result($id, $name, $moNo, $feedbackMsg, $rating, $isDisabled);
 $stmt->execute();



$i=0;

while($stmt->fetch())
{
    $i++;

echo '    <tr> ';
echo '                  <td class="border-bottom-0"> ';
echo '                    <h6 class="fw-semibold mb-0">' . $i . '</h6>';
echo '                  </td>';
echo '                  <td class="border-bottom-0">';
echo '                    <h6 class="fw-semibold mb-1"> ' . $name . ' </h6>';
 echo '                   <span class="fw-normal"><a href="tel:+91' . $moNo . '"> ' . $moNo . '</a></span>';
echo '                  </td>';
echo '                  <td class="border-bottom-0">';
echo '                    <p class="mb-0 fw-normal">' . $feedbackMsg . '</p>';
echo '                  </td>';
echo '                  <td class="border-bottom-0">';
 echo '                   <p class="mb-0 fw-normal">';
// echo '                     
 echo '                      <h6 class="fw-semibold mb-1"> ' . $rating . ' </h6>';

 echo '                   </p>';
 echo '                 </td>';
 echo '                  <td class="border-bottom-0">';
                        if($isDisabled === "No")
                        {
echo '                    <p class="mb-0 fw-normal"><button type="button" class="btn btn-danger m-1" onclick="setDisabled('. $id .');"><i class="ti ti-eye-off"></i></button></p>';
                        }
                        else
                        {
echo '                    <p class="mb-0 fw-normal"><button type="button" class="btn btn-success m-1" onclick="setEnabled('. $id .');"><i class="ti ti-eye"></i></button></p>';
                        }
echo '                  </td>';
echo '                </tr>';

}



$stmt->close();

?>
