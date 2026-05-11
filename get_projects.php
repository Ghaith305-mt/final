<?php
header("Content-Type: text/xml");
include "db.php";

$q = "SELECT * FROM projects";
$result = mysqli_query($conn, $q);

echo "<?xml version='1.0' encoding='UTF-8'?>";
echo "<projects>";
while ($row = mysqli_fetch_assoc($result)) {
    echo "<project>";
    echo "<title>"       . $row["title"]       . "</title>";
    echo "<description>" . $row["description"] . "</description>";
    echo "</project>";
}
echo "</projects>";
?>
