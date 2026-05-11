<?php
header("Content-Type: text/xml");
include "db.php";

$q = "SELECT * FROM skills";
$result = mysqli_query($conn, $q);

echo "<?xml version='1.0' encoding='UTF-8'?>";
echo "<skills>";
while ($row = mysqli_fetch_assoc($result)) {
    echo "<skill>";
    echo "<name>"     . $row["skill_name"] . "</name>";
    echo "<category>" . $row["category"]   . "</category>";
    echo "</skill>";
}
echo "</skills>";
?>
