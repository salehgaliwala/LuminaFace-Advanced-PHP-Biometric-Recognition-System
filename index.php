<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LuminaFace | Advanced Biometric Recognition</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap" rel="stylesheet">
    <!-- Load face-api.js -->
    <script defer src="https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js"></script>
    <script defer src="assets/js/app.js"></script>
</head>
<body>
    <div class="app-container">
        <header>
            <div class="logo">
                <span class="icon"></span>
                <h1>Lumina<span>Face</span></h1>
            </div>
            <div class="status-badge" id="systemStatus">Initializing System...</div>
        </header>

        <main>
            <div class="viewport-section">
                <div class="video-container">
                    <video id="video" autoplay muted playsinline></video>
                    <canvas id="overlay"></canvas>
                    <div class="scan-line"></div>
                    <div class="corner-accents">
                        <div class="top-left"></div>
                        <div class="top-right"></div>
                        <div class="bottom-left"></div>
                        <div class="bottom-right"></div>
                    </div>
                </div>
                
                <div class="controls">
                    <button id="toggleCamera" class="btn secondary">Start Camera</button>
                    <div class="recognition-info" id="recognitionInfo">
                        Ready to scan
                    </div>
                </div>
            </div>

            <aside class="sidebar">
                <section class="enroll-section">
                    <h2>Enroll New Identity</h2>
                    <p>Register a face to the biometric database.</p>
                    <div class="input-group">
                        <input type="text" id="userName" placeholder="Full Name" autocomplete="off">
                        <button id="enrollBtn" class="btn primary" disabled>Capture & Enroll</button>
                    </div>
                </section>

                <section class="database-section">
                    <div class="section-header">
                        <h2>Biometric Ledger</h2>
                        <span id="userCount" class="badge">0 Identities</span>
                    </div>
                    <div class="user-list" id="userList">
                        <!-- Users will be populated here -->
                        <div class="empty-state">No records found</div>
                    </div>
                </section>
            </aside>
        </main>

        <footer>
            <p>&copy; 2026 LuminaFace Biometrics • Powered by PHP & face-api.js</p>
        </footer>
    </div>

    <!-- Notification system -->
    <div id="toast" class="toast"></div>
</body>
</html>
