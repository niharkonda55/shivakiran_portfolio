<?php
header("Content-Type: application/json");

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$message = trim($data["message"] ?? "");

if (!$name || !$email || !$message) {
    echo json_encode(["ok" => false, "message" => "All fields required"]);
    exit;
}

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'niharthree03@gmail.com';
    $mail->Password = 'jdvs pziq nhvo yxfr';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;

    $mail->setFrom('niharthree03@gmail.com', 'Portfolio');
    $mail->addAddress('niharthree03@gmail.com');
    $mail->addReplyTo($email, $name);

    $mail->Subject = 'Portfolio Contact';
    $mail->Body =
        "Name: $name\nEmail: $email\n\nMessage:\n$message";

    $mail->send();

    echo json_encode(["ok" => true, "message" => "Message sent"]);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "message" => $mail->ErrorInfo]);
}
