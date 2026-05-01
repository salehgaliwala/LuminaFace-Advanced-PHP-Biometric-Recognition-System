/**
 * LuminaFace Core Logic
 */

const MODEL_URL = 'https://vladmandic.github.io/face-api/model/';
const video = document.getElementById('video');
const overlay = document.getElementById('overlay');
const statusBadge = document.getElementById('systemStatus');
const enrollBtn = document.getElementById('enrollBtn');
const toggleCameraBtn = document.getElementById('toggleCamera');
const recognitionInfo = document.getElementById('recognitionInfo');
const userListContainer = document.getElementById('userList');
const userCountBadge = document.getElementById('userCount');

let labeledFaceDescriptors = [];
let faceMatcher = null;
let isCameraOn = false;
let modelsLoaded = false;

// 1. Initialize System
async function init() {
    try {
        updateStatus('Loading AI Models...', 'warning');
        
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
            faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
        ]);

        modelsLoaded = true;
        updateStatus('System Ready', 'success');
        await fetchRegisteredUsers();
        
    } catch (err) {
        console.error(err);
        showToast('Failed to load models. Check connection.');
        updateStatus('Initialization Error', 'error');
    }
}

// 2. Fetch Users from PHP Backend
async function fetchRegisteredUsers() {
    try {
        const response = await fetch('api.php?action=fetch');
        const data = await response.json();
        
        if (data.success && data.users.length > 0) {
            labeledFaceDescriptors = data.users.map(user => {
                // Convert stored descriptor back to Float32Array
                const descriptor = new Float32Array(user.descriptor);
                return new faceapi.LabeledFaceDescriptors(user.name, [descriptor]);
            });

            faceMatcher = new faceapi.FaceMatcher(labeledFaceDescriptors, 0.6);
            updateUserList(data.users);
        } else {
            userListContainer.innerHTML = '<div class="empty-state">No biometric records</div>';
            userCountBadge.innerText = '0 Identities';
        }
    } catch (err) {
        console.error('Error fetching users:', err);
    }
}

// 3. Camera Management
toggleCameraBtn.addEventListener('click', async () => {
    if (!isCameraOn) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
            video.srcObject = stream;
            isCameraOn = true;
            toggleCameraBtn.innerText = 'Stop Camera';
            toggleCameraBtn.classList.replace('secondary', 'error-btn');
            document.querySelector('.scan-line').style.display = 'block';
            startDetection();
        } catch (err) {
            showToast('Camera access denied');
        }
    } else {
        const stream = video.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
        video.srcObject = null;
        isCameraOn = false;
        toggleCameraBtn.innerText = 'Start Camera';
        document.querySelector('.scan-line').style.display = 'none';
        recognitionInfo.innerText = 'Camera stopped';
    }
});

// 4. Real-time Detection Loop
async function startDetection() {
    const displaySize = { width: video.offsetWidth, height: video.offsetHeight };
    faceapi.matchDimensions(overlay, displaySize);

    setInterval(async () => {
        if (!isCameraOn || !modelsLoaded) return;

        const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks()
            .withFaceDescriptors();

        const resizedDetections = faceapi.resizeResults(detections, displaySize);
        overlay.getContext('2d').clearRect(0, 0, overlay.width, overlay.height);

        if (resizedDetections.length > 0) {
            enrollBtn.disabled = false;
            
            resizedDetections.forEach(detection => {
                const drawBox = new faceapi.draw.DrawBox(detection.detection.box, { 
                    label: 'Scanning...', 
                    boxColor: '#00f2ff' 
                });
                
                if (faceMatcher) {
                    const bestMatch = faceMatcher.findBestMatch(detection.descriptor);
                    recognitionInfo.innerText = `Identity: ${bestMatch.toString()}`;
                    
                    // Draw localized box with name
                    const matchBox = new faceapi.draw.DrawBox(detection.detection.box, { 
                        label: bestMatch.label,
                        boxColor: bestMatch.label === 'unknown' ? '#ff4757' : '#2ed573'
                    });
                    matchBox.draw(overlay);
                } else {
                    drawBox.draw(overlay);
                    recognitionInfo.innerText = 'Face detected (Unregistered)';
                }
            });
        } else {
            enrollBtn.disabled = true;
            recognitionInfo.innerText = 'Searching for face...';
        }
    }, 100);
}

// 5. Enrollment Logic
enrollBtn.addEventListener('click', async () => {
    const name = document.getElementById('userName').value.trim();
    if (!name) {
        showToast('Please enter a name first');
        return;
    }

    enrollBtn.disabled = true;
    enrollBtn.innerText = 'Processing...';

    const detection = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

    if (detection) {
        const descriptor = Array.from(detection.descriptor); // Convert to regular array for JSON
        
        try {
            const response = await fetch('api.php?action=register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, descriptor })
            });

            const result = await response.json();
            if (result.success) {
                showToast(`Identity Enrolled: ${name}`);
                document.getElementById('userName').value = '';
                await fetchRegisteredUsers(); // Refresh database
            } else {
                showToast('Enrollment failed: ' + result.message);
            }
        } catch (err) {
            showToast('API Connection Error');
        }
    } else {
        showToast('No face detected. Try moving closer.');
    }

    enrollBtn.disabled = false;
    enrollBtn.innerText = 'Capture & Enroll';
});

// Helpers
function updateStatus(text, type) {
    statusBadge.innerText = text;
    statusBadge.className = `status-badge ${type}`;
}

function updateUserList(users) {
    userCountBadge.innerText = `${users.length} ${users.length === 1 ? 'Identity' : 'Identities'}`;
    userListContainer.innerHTML = users.map(user => `
        <div class="user-item">
            <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
            <div class="user-info">
                <div class="user-name">${user.name}</div>
            </div>
        </div>
    `).join('');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Start
init();
