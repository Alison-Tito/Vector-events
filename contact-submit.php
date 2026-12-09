<?php

function respond($statusCode, $success, $message)
{
	http_response_code($statusCode);
	header('Cache-Control: no-store');
	header('X-Content-Type-Options: nosniff');

	$accept = isset($_SERVER['HTTP_ACCEPT']) ? $_SERVER['HTTP_ACCEPT'] : '';
	if (strpos($accept, 'application/json') !== false) {
		header('Content-Type: application/json; charset=utf-8');
		echo json_encode(array('success' => $success, 'message' => $message));
		exit;
	}

	header('Content-Type: text/html; charset=utf-8');
	$title = $success ? 'Thank you' : 'We could not submit your enquiry';
	$safeTitle = htmlspecialchars($title, ENT_QUOTES, 'UTF-8');
	$safeMessage = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
	echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' . $safeTitle . ' | Vector Events</title><style>body{margin:0;padding:40px 20px;background:#faf9f6;color:#303036;font:16px/1.6 Arial,sans-serif}.message{max-width:640px;margin:10vh auto;padding:32px;background:#fff;border-radius:12px;box-shadow:0 12px 32px rgba(20,14,33,.08)}h1{color:#21152e}a{color:#51247a}</style></head><body><main class="message"><h1>' . $safeTitle . '</h1><p>' . $safeMessage . '</p><p>If you cannot submit the form, email <a href="mailto:info@vectorevents.co.ug">info@vectorevents.co.ug</a>.</p><p><a href="contact.html#contact">Return to the contact form</a></p></main></body></html>';
	exit;
}

function postValue($key, $maxBytes, $multiline)
{
	if (!isset($_POST[$key]) || !is_string($_POST[$key])) {
		return '';
	}

	$value = str_replace("\0", '', $_POST[$key]);
	if ($multiline) {
		$value = str_replace(array("\r\n", "\r"), "\n", $value);
	} else {
		$value = preg_replace('/[\r\n\t]+/', ' ', $value);
	}

	$value = trim($value);
	return strlen($value) <= $maxBytes ? $value : null;
}

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
	header('Allow: POST');
	respond(405, false, 'Please submit the contact form to send your enquiry.');
}

$website = postValue('website', 500, false);
if ($website === null || $website !== '') {
	respond(400, false, 'We could not accept this submission. Please email info@vectorevents.co.ug directly.');
}

$name = postValue('name', 400, false);
$organization = postValue('organization', 500, false);
$email = postValue('email', 254, false);
$phone = postValue('phone', 100, false);
$service = postValue('service', 80, false);
$participants = postValue('participants', 12, false);
$eventDate = postValue('event_date', 10, false);
$venue = postValue('venue', 720, false);
$budget = postValue('budget', 400, false);
$requirements = postValue('requirements', 12000, true);

foreach (array($name, $organization, $email, $phone, $service, $participants, $eventDate, $venue, $budget, $requirements) as $value) {
	if ($value === null) {
		respond(422, false, 'Some answers are too long. Please shorten them and try again.');
	}
}

$dateUndecided = isset($_POST['date_undecided']) && $_POST['date_undecided'] === 'yes';
$venueUndecided = isset($_POST['venue_undecided']) && $_POST['venue_undecided'] === 'yes';
$services = array(
	'Conference Management',
	'Meeting Management',
	'Corporate Experiences',
	'Team Building',
	'Conference Energizers',
	'Conference Experiences',
	'Other'
);

if ($name === '' || $organization === '' || $email === '' || $phone === '' || $service === '' || $participants === '' || $requirements === '') {
	respond(422, false, 'Please complete all required fields before submitting.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
	respond(422, false, 'Please enter a valid email address.');
}

if (!preg_match('/^[0-9+().\-\s]{6,40}$/', $phone)) {
	respond(422, false, 'Please enter a valid phone number.');
}

if (!in_array($service, $services, true)) {
	respond(422, false, 'Please choose a valid service.');
}

$participantCount = filter_var($participants, FILTER_VALIDATE_INT, array(
	'options' => array('min_range' => 1, 'max_range' => 1000000)
));
if ($participantCount === false) {
	respond(422, false, 'Please enter an estimated participant count greater than zero.');
}

if (!$dateUndecided) {
	$date = DateTime::createFromFormat('!Y-m-d', $eventDate);
	if (!$date || $date->format('Y-m-d') !== $eventDate) {
		respond(422, false, 'Choose an event date or mark that the date is undecided.');
	}
}

if (!$venueUndecided && $venue === '') {
	respond(422, false, 'Enter a venue or preferred location, or mark that it is undecided.');
}

if ($requirements === '') {
	respond(422, false, 'Please describe your event requirements.');
}

if (!function_exists('mail')) {
	error_log('Contact enquiry could not be sent: PHP mail() is unavailable.');
	respond(503, false, 'Your enquiry was not sent. Please email info@vectorevents.co.ug directly.');
}

$body = implode("\n", array(
	'New event enquiry from the Vector Events website',
	'',
	'Name: ' . $name,
	'Organization: ' . $organization,
	'Email: ' . $email,
	'Phone: ' . $phone,
	'Service required: ' . $service,
	'Estimated participants: ' . $participantCount,
	'Event date: ' . ($dateUndecided ? 'Undecided' : $eventDate),
	'Venue or preferred location: ' . ($venueUndecided ? 'Undecided' : $venue),
	'Budget: ' . ($budget === '' ? 'Not provided' : $budget),
	'',
	'Event requirements:',
	$requirements
));
$headers = implode("\r\n", array(
	'From: Vector Events <info@vectorevents.co.ug>',
	'Reply-To: ' . $email,
	'MIME-Version: 1.0',
	'Content-Type: text/plain; charset=UTF-8'
));

if (!mail('info@vectorevents.co.ug', 'New event enquiry - Vector Events website', $body, $headers)) {
	error_log('Contact enquiry could not be sent: mail() returned false.');
	respond(503, false, 'Your enquiry was not sent. Please email info@vectorevents.co.ug directly.');
}

respond(200, true, 'Thank you. Your event enquiry has been sent to Vector Events. We will be in touch.');
