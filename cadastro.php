<?php
    require_once 'index.php';
    if ($_SERVER["REQUEST_METHOD"]=="POST"){
        $nome = $_POST["name"];
        $lastName = $_POST["lastname"];
        $email = $_POST["email"];
        $passcode = $_POST["passcode"];

            $query = "INSERT INTO usuarios(name,lastName,email,passcode)
            VALUES ('$nome','$lastName','$email','$passcode')";

            $stmt = $pdo->prepare($query);
            $stmt->execute();
    };
?>