<?php

if($_POST['modify']==="1")
{
    $mysqli1 = new mysqli("localhost", "root","", "bakery");


    $id = $_POST['id'];

    $sql = "UPDATE `tblfeedback` SET `isDisabled`='Yes' WHERE id = '$id'";

    if($mysqli1->query($sql)===TRUE)
    {
        echo "Success...!";
    }
    else
    {
        echo "Failed...!";
    }
}
else if($_POST['modify']==="2")
{
    $mysqli1 = new mysqli("localhost", "root","", "bakery");


    $id = $_POST['id'];

    $sql = "UPDATE `tblfeedback` SET `isDisabled`='No' WHERE id = '$id'";

    if($mysqli1->query($sql)===TRUE)
    {
        echo "Success...!";
    }
    else
    {
        echo "Failed...!";
    }
}
?>