<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Method Not Allowed"]);
    exit();
}

$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data) {
    $data = $_POST;
}

$fullName = htmlspecialchars(trim($data['fullName'] ?? ''));
$email = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone = htmlspecialchars(trim($data['phone'] ?? 'N/A'));
$company = htmlspecialchars(trim($data['company'] ?? 'Trade Individual'));
$subject = htmlspecialchars(trim($data['subject'] ?? 'General Inquiry'));
$message = htmlspecialchars(trim($data['message'] ?? ''));

if (empty($fullName) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(["error" => "Please provide your full name, email, and message."]);
    exit();
}

$ticketId = 'CW-' . substr(time(), -5);

// Email notification
$to = "info@ClassicWindowCoverings.com";
$emailSubject = "[Website Inquiry] {$subject} from {$fullName} - {$ticketId}";
$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Classic Window Coverings <inquiries@classicwindowcoverings.com>\r\n";
$headers .= "Reply-To: {$email}\r\n";

$body = "
<h2>New Website Inquiry</h2>
<p><strong>Ticket ID:</strong> {$ticketId}</p>
<p><strong>Name:</strong> {$fullName}</p>
<p><strong>Email:</strong> {$email}</p>
<p><strong>Phone:</strong> {$phone}</p>
<p><strong>Company:</strong> {$company}</p>
<p><strong>Subject:</strong> {$subject}</p>
<p><strong>Message:</strong></p>
<blockquote style='background:#f4f4f4;padding:12px;border-left:4px solid #C5A059;'>
  " . nl2br($message) . "
</blockquote>
";

@mail($to, $emailSubject, $body, $headers);

http_response_code(200);
echo json_encode([
    "success" => true,
    "ticketId" => $ticketId,
    "message" => "Inquiry received successfully."
]);
