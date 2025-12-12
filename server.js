// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Grammar correction endpoint
app.post('/api/process', async (req, res) => {
    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: 'No text provided' });
    }

    try {
        // Use Gemini API for grammar correction
        const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
        
        if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
            return res.status(500).json({ 
                error: 'Please set your GEMINI_API_KEY in the .env file. Get one from https://makersuite.google.com/app/apikey',
                corrected: text,
                reply: 'API key not configured. Please add your Gemini API key to the .env file.'
            });
        }
        
        // Using Gemini Flash (free tier)
        const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`;
        
        const prompt = `You are a helpful English grammar assistant. A user said: "${text}"

Please:
1. Correct any grammar mistakes in the sentence
2. Keep the meaning and intent the same
3. Respond ONLY with a JSON object in this exact format (no markdown, no extra text):
{
  "corrected": "the corrected sentence here",
  "hasErrors": true or false,
  "explanation": "brief explanation of what was fixed, or 'Perfect! No errors found.' if there are no errors"
}`;

        const response = await fetch(GEMINI_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        const data = await response.json();
        
        console.log('Original text:', text);
        console.log('API Response:', JSON.stringify(data, null, 2));
        
        if (!response.ok) {
            throw new Error(`Gemini API error: ${data.error?.message || 'Unknown error'}`);
        }
        
        if (!data.candidates || !data.candidates[0]) {
            throw new Error('Invalid response from Gemini API - no candidates returned');
        }
        
        const geminiResponse = data.candidates[0].content.parts[0].text;
        console.log('Gemini response:', geminiResponse);
        
        // Parse the JSON response from Gemini
        const jsonMatch = geminiResponse.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Could not parse Gemini response');
        }
        
        const result = JSON.parse(jsonMatch[0]);
        
        console.log('Corrected text:', result.corrected);

        res.json({
            corrected: result.corrected,
            reply: result.explanation
        });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Failed to process text: ' + error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`📝 Open http://localhost:${PORT} in your browser to use the Voice Grammar Bot`);
    console.log('Make sure to set your GEMINI_API_KEY environment variable');
});
