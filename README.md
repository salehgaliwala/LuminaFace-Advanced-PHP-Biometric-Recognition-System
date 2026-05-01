# 🌌 LuminaFace: Advanced PHP Biometric Recognition System

[![PHP Version](https://img.shields.io/badge/php-%3E%3D7.4-8892bf.svg?style=flat-square)](https://www.php.net/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Technology](https://img.shields.io/badge/Technology-face--api.js-blueviolet.svg?style=flat-square)](https://github.com/justadudewhohacks/face-api.js)

**LuminaFace** is a high-performance, web-based face recognition and biometric enrollment system. By combining the power of **face-api.js** (built on TensorFlow.js) for client-side AI processing with a robust **PHP & SQLite** backend, LuminaFace delivers real-time identity verification directly in the browser.

---

## ✨ Key Features

- 🎯 **Real-time Face Detection**: High-accuracy tracking using Tiny Face Detector.
- 🧬 **Biometric Enrollment**: Capture 128-float face descriptors and store them securely in a SQLite ledger.
- 🔍 **Instant Recognition**: Cross-reference live camera feeds against the biometric database with sub-second latency.
- 🎨 **Premium UI/UX**: Sleek, modern interface with glassmorphism, scan-line animations, and dynamic status updates.
- 📱 **Fully Responsive**: Optimized for desktop and mobile browsers.
- 🛡️ **Privacy Focused**: Face processing happens locally in the user's browser; only mathematical descriptors are sent to the server.

---

## 🚀 Tech Stack

- **Frontend**: HTML5, Vanilla CSS3 (Custom Design System), JavaScript (ES6+)
- **AI Engine**: [face-api.js](https://github.com/justadudewhohacks/face-api.js) (TensorFlow.js)
- **Backend**: PHP 7.4+
- **Database**: SQLite 3 (Portable and lightweight)
- **Icons & Fonts**: Google Fonts (Outfit)

---

## 🛠️ Installation & Setup

### Prerequisites
- A local web server (XAMPP, WAMP, MAMP, or Nginx).
- PHP 7.4 or higher installed.
- SQLite3 extension enabled in PHP.

### Steps
1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/php-face-recognition.git
   cd php-face-recognition
   ```

2. **Set up permissions**:
   Ensure the directory is writable so the PHP script can create the `faces.db` SQLite file.
   ```bash
   chmod -R 775 .
   ```

3. **Launch**:
   Move the folder to your web server's root (e.g., `htdocs` or `www`) and navigate to `http://localhost/php-face-recognition`.

4. **Model Loading**:
   On the first run, the system will download the pre-trained weights from the CDN. Ensure you have an active internet connection.

---

## 📖 Usage Guide

1. **Start the System**: Click the **"Start Camera"** button to initialize the video feed.
2. **Scan**: Look at the camera. The AI will draw a bounding box around detected faces.
3. **Enroll**: 
   - Enter a name in the "Full Name" input field.
   - Click **"Capture & Enroll"**.
   - The face's unique biometric signature is now stored in the **Biometric Ledger**.
4. **Identify**: Once enrolled, the system will automatically recognize the face and display the identity overlay in real-time.

---

## 📂 Project Structure

```text
├── assets/
│   ├── css/
│   │   └── style.css      # Premium custom styling
│   └── js/
│       └── app.js         # Core face-api logic & camera handling
├── api.php                # RESTful API for SQLite interactions
├── index.php              # Main application interface
└── faces.db               # SQLite database (auto-generated)
```

---

## 🔒 Security & Privacy

LuminaFace is designed with privacy in mind. Unlike traditional systems that store raw images, LuminaFace:
1. **Never uploads images**: The actual image never leaves your device.
2. **Descriptor Hashing**: Only the 128-point mathematical representation (descriptor) is stored.
3. **Local Inference**: All AI detection and recognition tasks are performed on the client side.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! If you have ideas for features or find bugs, please open an issue or submit a pull request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git checkout origin feature/AmazingFeature`)
5. Open a Pull Request

---

**Built with ❤️ for the Developer Community by LuminaFace Biometrics.**
