# 🎙️ Voice Grammar Bot

An intelligent voice-powered grammar correction application that uses Google's Gemini AI to help improve your English grammar in real-time.

## ✨ Features

- **Speech Recognition** - Speak naturally and the app captures your words
- **Editable Text** - Edit the captured text before processing
- **AI-Powered Grammar Correction** - Uses Gemini 2.5 Flash-Lite for intelligent corrections
- **Voice Feedback** - Bot speaks back the corrected sentence and explanation
- **Real-time Processing** - Instant grammar corrections with detailed explanations

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- A free Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
- A modern web browser (Chrome recommended for best speech recognition)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd translator
```

2. Install dependencies:
```bash
npm install
```

3. Set up your environment variables:
   - Copy `.env.example` to `.env`
   - Add your Gemini API key:
```bash
cp .env.example .env
```
   - Edit `.env` and replace `YOUR_GEMINI_API_KEY_HERE` with your actual API key

4. Start the server:
```bash
node server.js
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

## 🎯 How to Use

1. **Click "Start Talking"** - Grant microphone permission if prompted
2. **Speak clearly** in English
3. **Edit if needed** - The captured text appears in an editable field
4. **Press Enter** or click "Process Text" to check grammar
5. **Listen** to the bot's feedback and see the corrected version

## 🛠️ Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js, Express
- **AI**: Google Gemini 2.5 Flash-Lite API
- **Speech**: Web Speech API (SpeechRecognition & SpeechSynthesis)

## 📁 Project Structure

```
translator/
├── index.html          # Main HTML file
├── style.css           # Styling
├── script.js           # Frontend JavaScript (speech recognition)
├── server.js           # Backend API server
├── package.json        # Dependencies
├── .env               # Environment variables (not committed)
├── .env.example       # Example environment file
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## ⚙️ Configuration

The application uses the following environment variables:

- `GEMINI_API_KEY` - Your Gemini API key (required)
- `PORT` - Server port (default: 3000)

## 🤝 Team

This project was built with ❤️ by:

- **Keerthana Vinod**
- **C Raniya Nazrine**
- **Navaneeth Santhosh**

## 📝 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

**Microphone not working?**
- Ensure you've granted microphone permissions in your browser
- Use Chrome or Edge for best compatibility

**API errors?**
- Check that your Gemini API key is correctly set in `.env`
- Verify you haven't exceeded the free tier rate limits
- Check your internet connection

**Port already in use?**
- Stop any running Node processes: `taskkill /F /IM node.exe`
- Or change the PORT in `.env`

## 🌟 Features in Detail

### Smart Grammar Correction
The app filters out capitalization errors since speech recognition doesn't preserve case properly, focusing on actual grammatical mistakes.

### Editable Input
Unlike basic speech apps, you can edit the recognized text before processing - perfect for fixing speech recognition errors.

### Natural Responses
Gemini AI provides natural, conversational explanations of grammar corrections, making learning easier.

## 🔮 Future Enhancements

- Support for multiple languages
- Grammar rule explanations
- Learning progress tracking
- Custom voice selection
- Offline mode

---

Made with 💙 by our amazing team!
