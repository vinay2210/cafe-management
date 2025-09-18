<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone_number = $_POST['phone_number'];
    $date = $_POST['date'];
    $time = $_POST['time'];

    // Create an array with the received data
    $newReservation = [
        'name' => $name,
        'email' => $email,
        'phone_number' => $phone_number,
        'date' => $date,
        'time' => $time,
    ];

    // Path to your JSON file
    $filePath = 'C:\\Users\\sande\\OneDrive\\Desktop\\Cafe Website1\\my-react-app\\reservation.json';

    // Check if the file exists
    if (file_exists($filePath)) {
        // Get the existing data
        $existingData = json_decode(file_get_contents($filePath), true);
        // Append the new reservation
        $existingData[] = $newReservation;
    } else {
        // If file does not exist, create an array with the new reservation
        $existingData = [$newReservation];
    }

    // Encode the data back to JSON and save it to the file
    file_put_contents($filePath, json_encode($existingData, JSON_PRETTY_PRINT));

    echo "Reservation submitted successfully!";
} else {
    echo "Invalid request method.";
}
?>




<?php
// $servername = "localhost"; // Change if your server name is different
// $username = "root"; // Change if your MySQL username is different
// $password = ""; // Change if your MySQL password is different
// $dbname = "test"; // Change to your database name

// // Create connection
// $conn = new mysqli($servername, $username, $password, $dbname);

// // Check connection
// if ($conn->connect_error) {
//   die("Connection failed: " . $conn->connect_error);
// }

// // Get the form data
// $name = $_POST['name'];
// $email = $_POST['email'];
// $phone_number = $_POST['phone_number'];
// $date = $_POST['date'];
// $time = $_POST['time'];

// // Insert the data into the database
// $sql = "INSERT INTO registration (name, email, phone_number, date, time) VALUES ('$name', '$email', '$phone_number', '$date', '$time')";

// if ($conn->query($sql) === TRUE) {
//   echo "New record created successfully";
// } else {
//   echo "Error: " . $sql . "<br>" . $conn->error;
// }

// $conn->close();
?>


<?php
// $name = $_POST['name'];
// $email = $_POST['email'];
// $phone_number = $_POST['phone_number'];
// $date = $_POST['date'];
// $time = $_POST['time'];

// 	// Database connection
// 	$conn = new mysqli('localhost','root','','test');
// 	if($conn->connect_error){
// 		echo "$conn->connect_error";
// 		die("Connection Failed : ". $conn->connect_error);
// 	} else {
// 		$stmt = $conn->prepare("insert into registration(name, email, phone_number, date ,time) values(?, ?, ?, ?, ?)");
// 		$stmt->bind_param("ssiss", $name, $email, $phone_number, $date, $time);
// 		$execval = $stmt->execute();
// 		echo $execval;
// 		echo "Registration successfully...";
// 		$stmt->close();
// 		$conn->close();
// 	}
?>