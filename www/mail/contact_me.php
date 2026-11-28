<?php
// require_once('Dotenv.php');
// require_once('Loader.php');
// require_once('Validator.php');
//
// $dotenv = new Dotenv\Dotenv(__DIR__);
// $dotenv->load();

$to = getenv('MAIL_TO');
$from = getenv('MAIL_FROM');

// Check for empty fields
if(empty($_POST['name'])  		||
   empty($_POST['email']) 		||
   empty($_POST['phone']) 		||
   empty($_POST['message'])	||
   !filter_var($_POST['email'],FILTER_VALIDATE_EMAIL))
   {
	echo "No arguments Provided!";
	return false;
   }
	
$name = $_POST['name'];
$email_address = $_POST['email'];
$phone = $_POST['phone'];
$message = $_POST['message'];
	
// Create the email and send the message
$email_subject = "Contact site web: $name";
$email_body = "Vous avez reçu un message depuis " . $_SERVER['HTTP_HOST'] . ".\n\n"
    . "Nom: $name\n"
    . "Email: $email_address\n"
    . "Téléphone: $phone\n\n"
    . "Message:\n$message";
$headers = "From: $from\n";
$headers .= "Reply-To: $email_address\n";
$headers .= "Content-Type: text/plain; charset=UTF-8";
$res = mail($to, $email_subject, $email_body, $headers);
// $res = false;
if (!$res) {
    http_response_code(500);
}
else {
    http_response_code(200);
}
