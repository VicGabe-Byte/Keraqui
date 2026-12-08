<?php
    $servidor = "localhost";
    $usuario = "root";
    $senha = "";
    $banco = "keraqui";

    try{
        $pdo = new PDO("mysql:hots=$servidor;dbname=$banco", $usuario, $senha);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PD::ERRMODE_EXCEPTION);
        echo "Conectado com sucesso!";
    }catch(Exception $e){
        echo "Erro: ".$e->getMessage();
    };
    ?>
    
