const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// TEST API ROOT
app.get('/api', (req, res) => {
  res.json({ status: 'API OK' });
});

// SONGS ENDPOINT (DUMMY)
app.get('/api/songs', (req, res) => {
  res.json({
    songs: [
      {
        id: '1',
        title: 'Test Lagu',
        artist: 'Bocilfy',
        audio_url: 'https://example.com/test.mp3',
        cover_url: ''
      }
    ]
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log('Backend running on port', PORT);
});
