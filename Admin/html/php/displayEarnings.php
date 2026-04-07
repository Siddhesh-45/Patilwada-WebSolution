<?php
$host = 'localhost';     // Database host
$dbname = 'bakery';  // Database name
$username = 'root'; // Database username
$password = ''; // Database password

try {
    // Create a PDO instance
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    // Set the PDO error mode to exception
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
     
}
catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}


$sql="SELECT SUM(`sales`) AS total_amount FROM `tblproducts`";
$stmt = $pdo->prepare($sql);
 $stmt->execute();
  $result = $stmt->fetch(PDO::FETCH_ASSOC);
 $sale=$result['total_amount'];
 echo $sale;
?>

