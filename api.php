<?php
header('Content-Type: application/json');

$db_file = 'faces.db';

// Initialize Database
try {
    $db = new PDO("sqlite:$db_file");
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Create users table if not exists
    $db->exec("CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        descriptor TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");
} catch (PDOException $e) {
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

switch ($action) {
    case 'register':
        if ($method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $name = $input['name'] ?? '';
            $descriptor = $input['descriptor'] ?? '';

            if (empty($name) || empty($descriptor)) {
                echo json_encode(['success' => false, 'message' => 'Missing name or descriptor']);
                break;
            }

            try {
                $stmt = $db->prepare("INSERT INTO users (name, descriptor) VALUES (:name, :descriptor)");
                $stmt->execute([':name' => $name, ':descriptor' => json_encode($descriptor)]);
                echo json_encode(['success' => true, 'message' => 'User registered successfully']);
            } catch (PDOException $e) {
                echo json_encode(['success' => false, 'message' => 'Registration failed: ' . $e->getMessage()]);
            }
        }
        break;

    case 'fetch':
        if ($method === 'GET') {
            try {
                $stmt = $db->query("SELECT name, descriptor FROM users");
                $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                // Decode descriptors back to arrays
                foreach ($users as &$user) {
                    $user['descriptor'] = json_decode($user['descriptor'], true);
                }
                
                echo json_encode(['success' => true, 'users' => $users]);
            } catch (PDOException $e) {
                echo json_encode(['success' => false, 'message' => 'Fetch failed: ' . $e->getMessage()]);
            }
        }
        break;

    default:
        echo json_encode(['error' => 'Invalid action']);
        break;
}
