// script.js

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusEl = document.getElementById('status');
const userText = document.getElementById('userText');
const correctedText = document.getElementById('correctedText');
const botReply = document.getElementById('botReply');
const processBtn = document.getElementById('processBtn');

let recognition;

// Check browser support
if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
        statusEl.textContent = "Listening...";
        startBtn.disabled = true;
        stopBtn.disabled = false;
    };

    recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        userText.value = text;
        processBtn.style.display = 'inline-block';
        statusEl.textContent = "Text captured. Edit if needed, then click 'Process Text'.";
    };

    recognition.onerror = (e) => {
        console.error('Speech recognition error:', e.error);
        
        // Provide specific error messages based on the error type
        switch(e.error) {
            case 'not-allowed':
                statusEl.textContent = "❌ Microphone access denied. Please allow microphone permission.";
                break;
            case 'no-speech':
                statusEl.textContent = "🔇 No speech detected. Please try again.";
                break;
            case 'audio-capture':
                statusEl.textContent = "🎤 No microphone found. Please connect a microphone.";
                break;
            case 'network':
                statusEl.textContent = "🌐 Network error. Please check your internet connection.";
                break;
            case 'aborted':
                statusEl.textContent = "Stopped.";
                break;
            default:
                statusEl.textContent = `Error: ${e.error}. Please try again.`;
        }
        
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };

    recognition.onend = () => {
        startBtn.disabled = false;
        stopBtn.disabled = true;
    };
} else {
    alert("Speech Recognition not supported! Please use Google Chrome.");
}

// Start & Stop buttons
startBtn.onclick = () => recognition.start();
stopBtn.onclick = () => recognition.stop();

// Process button - handles both manual edits and speech input
processBtn.onclick = () => processText();

// Also allow processing by pressing Enter in the textarea
userText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); // Prevent newline
        processText();
    }
});

// Function to process the text (grammar correction)
function processText() {
    const text = userText.value.trim();
    
    if (!text || text === '—') {
        statusEl.textContent = "Please enter some text first.";
        return;
    }
    
    statusEl.textContent = "Processing...";
    processBtn.disabled = true;
    
    // Send to backend
    fetch('/api/process', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ text })
    })
    .then(res => res.json())
    .then(data => {
        correctedText.textContent = data.corrected;
        botReply.textContent = data.reply;
        statusEl.textContent = "Idle";
        processBtn.disabled = false;
        speakText(data.reply);
    })
    .catch(err => {
        console.error(err);
        statusEl.textContent = "Error communicating with server.";
        processBtn.disabled = false;
    });
}

// Function to speak the bot's reply
function speakText(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-US';
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}
