<?php
header("Content-Type: text/xml");
include "db.php";

$q = "SELECT * FROM certificates";
$result = mysqli_query($conn, $q);

echo "<?xml version='1.0' encoding='UTF-8'?>";
echo "<certificates>";
while ($row = mysqli_fetch_assoc($result)) {
    echo "<certificate>";
    echo "<title>" . $row["title"] . "</title>";
    echo "</certificate>";
}
echo "</certificates>";
?>
