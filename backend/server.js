const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const path = require('path');
const authRoutes = require('./routes/auth');
const musicRoutes = require('./routes/music');
const adminRoutes = require('./routes/admin');

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);
app.use('/api/admin', adminRoutes);

const songs = [
  { id: 1, title: 'Hukum - Thalaivar Alapparai', artist: 'Anirudh', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500' },
  { id: 2, title: 'Illuminati (Malayalam)', artist: 'Sushin Shyam', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', cover: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f462?w=500' },
  { id: 3, title: 'Kurchi Madathapetti', artist: 'Thaman S', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500' },
  { id: 4, title: 'Arabic Kuthu', artist: 'Anirudh', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500' },
  { id: 5, title: 'Naa Ready', artist: 'Thalapathy Vijay', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500' },
  { id: 6, title: 'Kaavaalaa', artist: 'Shilpa Rao', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', cover: 'https://images.unsplash.com/photo-1470229722913-7c090bf821bd?w=500' },
  { id: 7, title: 'Rathamaarey', artist: 'Vishal Mishra', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', cover: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500' },
  { id: 8, title: 'Chaleya', artist: 'Arijit Singh', file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', cover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500' },
];

// API route
app.get('/api/songs', (req, res) => {
  res.json(songs);
});

// Serve static files
app.use('/songs', express.static('songs'));
app.use('/covers', express.static('covers'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
