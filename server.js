require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Token endpoint - generates LiveKit access token via Vocal Bridge API
app.post('/api/voice-token', async (req, res) => {
  try {
    const { participant_name = 'User' } = req.body;

    const response = await fetch('https://vocalbridgeai.com/api/v1/token', {
      method: 'POST',
      headers: {
        'X-API-Key': process.env.VOCAL_BRIDGE_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ participant_name })
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Vocal Bridge API error:', error);
      return res.status(response.status).json({ error: 'Failed to get token' });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Token generation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🎙️  Bite Check app running at http://localhost:${PORT}`);
});
