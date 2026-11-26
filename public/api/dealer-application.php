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

$companyName = htmlspecialchars(trim($data['companyName'] ?? ''));
$dba = htmlspecialchars(trim($data['dba'] ?? 'N/A'));
$businessType = htmlspecialchars(trim($data['businessType'] ?? 'N/A'));
$yearsInBusiness = htmlspecialchars(trim($data['yearsInBusiness'] ?? 'N/A'));
$resaleTaxId = htmlspecialchars(trim($data['resaleTaxId'] ?? 'Provided upon approval'));
$firstName = htmlspecialchars(trim($data['firstName'] ?? ''));
$lastName = htmlspecialchars(trim($data['lastName'] ?? ''));
$email = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone = htmlspecialchars(trim($data['phone'] ?? ''));
$address = htmlspecialchars(trim($data['address'] ?? 'N/A'));
$city = htmlspecialchars(trim($data['city'] ?? 'N/A'));
$state = htmlspecialchars(trim($data['state'] ?? 'GA'));
$zip = htmlspecialchars(trim($data['zip'] ?? 'N/A'));
$estimatedVolume = htmlspecialchars(trim($data['estimatedVolume'] ?? 'N/A'));
$currentSupplier = htmlspecialchars(trim($data['currentSupplier'] ?? 'None'));
$notes = htmlspecialchars(trim($data['notes'] ?? 'None'));

if (empty($companyName) || empty($firstName) || empty($lastName) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode(["error" => "Please fill in all required fields (Company, Name, Email, Phone)."]);
    exit();
}

$applicationRef = 'DLR-' . substr(time(), -6);

// Email notification
$to = "info@ClassicWindowCoverings.com";
$emailSubject = "[Dealer Application] {$companyName} ({$firstName} {$lastName}) - {$applicationRef}";
$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Classic Window Coverings <applications@classicwindowcoverings.com>\r\n";
$headers .= "Reply-To: {$email}\r\n";

$body = "
<h2>New Wholesale Dealer Application</h2>
<p><strong>Application Ref:</strong> {$applicationRef}</p>
<hr />
<h3>Company Details</h3>
<p><strong>Company:</strong> {$companyName} (DBA: {$dba})</p>
<p><strong>Type:</strong> {$businessType} | <strong>Years in Business:</strong> {$yearsInBusiness}</p>
<p><strong>Tax ID:</strong> {$resaleTaxId}</p>
<hr />
<h3>Primary Contact</h3>
<p><strong>Contact:</strong> {$firstName} {$lastName}</p>
<p><strong>Email:</strong> {$email}</p>
<p><strong>Phone:</strong> {$phone}</p>
<p><strong>Facility Address:</strong> {$address}, {$city}, {$state} {$zip}</p>
<hr />
<h3>Trade Profile</h3>
<p><strong>Estimated Volume:</strong> {$estimatedVolume}</p>
<p><strong>Current Supplier:</strong> {$currentSupplier}</p>
<p><strong>Notes / Special Requests:</strong> " . nl2br($notes) . "</p>
";

@mail($to, $emailSubject, $body, $headers);

http_response_code(200);
echo json_encode([
    "success" => true,
    "applicationRef" => $applicationRef,
    "message" => "Dealer application submitted successfully."
]);
