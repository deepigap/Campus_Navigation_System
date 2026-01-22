<?php
// Database setup script
$host = 'localhost';
$user = 'root';
$pass = '';
$dbname = 'campus_navigation';

try {
    // Connect to MySQL without database name first
    $conn = new PDO("mysql:host=$host", $user, $pass);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Create database if not exists
    $conn->exec("CREATE DATABASE IF NOT EXISTS $dbname");
    echo "Database '$dbname' created or already exists.\n";
    
    // Connect to the database
    $conn = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Read and execute the SQL schema
    $sql = file_get_contents('database.sql');
    $conn->exec($sql);
    
    echo "Database tables created successfully.\n";
    echo "Setup complete!\n";
    
} catch(PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>
