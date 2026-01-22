<?php
// Database viewer for PHP backend
require_once 'config.php';

$db = getDB();

echo "<!DOCTYPE html>
<html>
<head>
    <title>Campus Navigation - Database Viewer</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .table-container { margin: 20px 0; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .header { background: #333; color: white; padding: 20px; text-align: center; }
        .table-title { background: #4CAF50; color: white; padding: 10px; margin: 10px 0; }
        .no-data { color: #888; font-style: italic; }
        .record-count { color: #666; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class='header'>
        <h1>Campus Navigation System - Database Viewer</h1>
        <p>PHP Backend with MySQL Database</p>
    </div>";

// Get all table names
$stmt = $db->query("SHOW TABLES");
$tables = $stmt->fetchAll(PDO::FETCH_COLUMN);

echo "<div class='table-container'>
        <h3>Found " . count($tables) . " tables in database</h3>
      </div>";

foreach ($tables as $table) {
    echo "<div class='table-title'>TABLE: " . strtoupper($table) . "</div>";
    
    // Get table structure
    $stmt = $db->query("DESCRIBE $table");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get all data
    $stmt = $db->query("SELECT * FROM $table ORDER BY id DESC LIMIT 50");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "<table>";
    
    // Header
    echo "<tr style='background-color: #f2f2f2;'>";
    foreach ($columns as $column) {
        echo "<th>" . htmlspecialchars($column['Field']) . "</th>";
    }
    echo "</tr>";
    
    // Data
    if ($rows) {
        foreach ($rows as $row) {
            echo "<tr>";
            foreach ($columns as $column) {
                $field = $column['Field'];
                $value = $row[$field] ?? '';
                echo "<td>" . htmlspecialchars($value) . "</td>";
            }
            echo "</tr>";
        }
        echo "<tr><td colspan='" . count($columns) . "' class='record-count'>Total records: " . count($rows) . "</td></tr>";
    } else {
        echo "<tr><td colspan='" . count($columns) . "' class='no-data'>No data in this table yet</td></tr>";
    }
    
    echo "</table>";
}

echo "<div style='margin-top: 30px; padding: 20px; background: #f9f9f9; border-radius: 5px;'>
        <h3>Quick Actions:</h3>
        <ul>
            <li><a href='../index.html'>Go to Frontend</a></li>
            <li><a href='javascript:location.reload()'>Refresh Data</a></li>
            <li>Database: " . DB_NAME . "</li>
            <li>Host: " . DB_HOST . "</li>
        </ul>
      </div>
</body>
</html>";
?>
