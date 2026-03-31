<?php
/**
 * contact_handler.php
 * - Smart email routing based on subject/journal
 * - Saves a backup copy of every submission to /logs/contact_log.txt
 */

header('Content-Type: application/json');

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ============================================================
//  Collect & sanitize inputs
// ============================================================
$firstName = trim(strip_tags($_POST['firstname'] ?? ''));
$lastName  = trim(strip_tags($_POST['lastname']  ?? ''));
$email     = trim(strip_tags($_POST['email']     ?? ''));
$phone     = trim(strip_tags($_POST['phone']     ?? ''));
$subject   = trim(strip_tags($_POST['subject']   ?? ''));
$journal   = trim(strip_tags($_POST['journals']  ?? ''));
$service   = trim(strip_tags($_POST['service']   ?? ''));
$message   = trim(strip_tags($_POST['message']   ?? ''));

// ============================================================
//  Validation
// ============================================================
$errors = [];
if (empty($firstName)) $errors[] = 'First name is required.';
if (empty($lastName))  $errors[] = 'Last name is required.';
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email address is required.';
if (empty($subject))   $errors[] = 'Subject is required.';
if (empty($message))   $errors[] = 'Message is required.';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

// ============================================================
//  Smart email routing
//  - Journal selected → journalname@andromedapublisher.org
//  - Books           → books@andromedapublisher.org
//  - Everything else → executive_director@andromedapublisher.org
// ============================================================
$domain    = 'andromedapublisher.org';
$executive = "executive_director@{$domain}";


if ($subject === 'journals' && !empty($journal)) {
    // e.g. AWL → awl@andromedapublisher.org
    $to = strtolower($journal) . "@{$domain}";
} elseif ($subject === 'books') {
    $to = "books@{$domain}";
} elseif ($subject === 'academic-service') {
    $to = "academic_services@{$domain}";
} else {
    $to = $executive;
}

// ============================================================
//  Build email body
// ============================================================
$mailSubject = 'New Contact Form Submission - ' . ucfirst($subject);

$body  = "You have received a new message from the Andromeda Publisher website.\n\n";
$body .= "Name:    {$firstName} {$lastName}\n";
$body .= "Email:   {$email}\n";
$body .= "Phone:   " . ($phone ?: 'Not provided') . "\n";
$body .= "Subject: {$subject}\n";
if ($journal) $body .= "Journal: {$journal}\n";
if ($service) $body .= "Service: {$service}\n";
$body .= "\nMessage:\n{$message}\n";
$body .= "\n--\nSent to: {$to}\n";

$headers  = "From: noreply@{$domain}\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// ============================================================
//  Save backup log on the server
//  Saved to: /logs/contact_log.txt  (next to your PHP/ folder)
//  Each entry is separated by a line of dashes
// ============================================================
$logDir  = __DIR__ . '/logs';
$logFile = $logDir . '/contact_log.txt';

// Create logs folder if it doesn't exist
if (!is_dir($logDir)) {
    mkdir($logDir, 0755, true);
}

$timestamp = date('Y-m-d H:i:s');
$logEntry  = "================================================================\n";
$logEntry .= "Date:    {$timestamp}\n";
$logEntry .= "Sent to: {$to}\n";
$logEntry .= $body . "\n\n";

file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);

// ============================================================
//  Send the email
// ============================================================
if (mail($to, $mailSubject, $body, $headers)) {
    echo json_encode(['success' => true, 'message' => 'Your message has been sent successfully. We will get back to you soon!']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Sorry, there was an error sending your message. Please try again later.']);
}
