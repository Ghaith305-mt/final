<?php
header("Content-Type: text/xml");
include "db.php";

$q = "SELECT * FROM user_info WHERE id = 1";
$result = mysqli_query($conn, $q);
$row = mysqli_fetch_assoc($result);

echo "<?xml version='1.0' encoding='UTF-8'?>";
echo "<user>";
echo "<name>"        . $row["name"]            . "</name>";
echo "<role>"        . $row["role"]            . "</role>";
echo "<email>"       . $row["email"]           . "</email>";
echo "<phone>"       . $row["phone"]           . "</phone>";
echo "<location>"    . $row["location"]        . "</location>";
echo "<summary>"     . $row["summary"]         . "</summary>";
echo "<gpa>"         . $row["gpa"]             . "</gpa>";
echo "<university>"  . $row["university"]      . "</university>";
echo "<graduation>"  . $row["graduation_year"] . "</graduation>";
echo "</user>";
?>
