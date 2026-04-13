const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// Ensure uploads directories exist
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Create Category
router.post('/categories', async (req, res) => {
  try {
    const { name } = req.body;
    const category = await prisma.category.create({
      data: { name }
    });
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: 'Error creating category' });
  }
});

// Create Singer
router.post('/singers', upload.single('image'), async (req, res) => {
  try {
    const { name } = req.body;
    const imageUrl = req.file ? `http://localhost:3000/uploads/${req.file.filename}` : null;
    
    const singer = await prisma.singer.create({
      data: { name, imageUrl }
    });
    res.json(singer);
  } catch (error) {
    res.status(500).json({ error: 'Error creating singer' });
  }
});

// Create Song
router.post('/songs', upload.fields([{ name: 'audio', maxCount: 1 }, { name: 'cover', maxCount: 1 }]), async (req, res) => {
  try {
    const { title, singerId, categoryId, isNew } = req.body;
    
    if (!req.files || !req.files['audio']) {
      return res.status(400).json({ error: 'Audio file is required' });
    }

    const audioUrl = `http://localhost:3000/uploads/${req.files['audio'][0].filename}`;
    const coverUrl = req.files['cover'] ? `http://localhost:3000/uploads/${req.files['cover'][0].filename}` : null;

    const song = await prisma.song.create({
      data: {
        title,
        audioUrl,
        coverUrl,
        isNew: isNew === 'true',
        singerId: parseInt(singerId),
        categoryId: parseInt(categoryId)
      }
    });

    res.json(song);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating song' });
  }
});

// Create Song by URL (for bulk import — uses singer/category names, not IDs)
router.post('/songs/url', async (req, res) => {
  try {
    const { title, singerName, categoryName, audioUrl, coverUrl, isNew } = req.body;

    if (!title || !singerName || !categoryName || !audioUrl) {
      return res.status(400).json({ error: 'title, singerName, categoryName, and audioUrl are required' });
    }

    // Look up singer by name
    const singer = await prisma.singer.findFirst({ where: { name: singerName } });
    if (!singer) return res.status(404).json({ error: `Singer not found: "${singerName}"` });

    // Look up category by name
    const category = await prisma.category.findFirst({ where: { name: categoryName } });
    if (!category) return res.status(404).json({ error: `Category not found: "${categoryName}"` });

    const song = await prisma.song.create({
      data: {
        title,
        audioUrl,
        coverUrl: coverUrl || null,
        isNew: isNew !== false && isNew !== 'false',
        singerId: singer.id,
        categoryId: category.id
      }
    });

    res.json(song);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating song' });
  }
});

// ============================================================
// AI AUTO-IMPORT — Query JioSaavn Internal API
// ============================================================
router.post('/ai-import', async (req, res) => {
  const { query, type, categoryOverride } = req.body;
  if (!query) return res.status(400).json({ error: 'query is required' });

  try {
    // --- Step 1: Search JioSaavn Real Internal API ---
    const searchUrl = `https://www.jiosaavn.com/api.php?__call=search.getResults&q=${encodeURIComponent(query)}&p=1&n=50&_format=json&_marker=0&ctx=wap6dot0`;

    const apiRes = await fetch(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json, text/plain, */*',
        'Referer': 'https://www.jiosaavn.com/'
      }
    });

    if (!apiRes.ok) throw new Error(`JioSaavn returned status ${apiRes.status}`);
    const apiData = await apiRes.json();

    const rawSongs = apiData?.results || [];
    if (rawSongs.length === 0) {
      return res.json({ inserted: 0, skipped: 0, errors: 0, songs: [], message: 'No songs found for this query.' });
    }

    const results = [];

    for (const track of rawSongs) {
      try {
        // --- Parse fields from JioSaavn internal response ---
        const title = track.title || track.song || 'Unknown';
        const movie = track.album || null;
        const singerRaw = track.singers || track['primary_artists'] || track.music || '';
        const singerName = singerRaw.split(',')[0].replace(/<[^>]*>/g, '').trim() || 'Unknown Artist';

        // Cover image — JioSaavn internal uses 150x150 URLs, upgrade to 500x500
        const rawImage = track.image || null;
        const coverUrl = rawImage ? rawImage.replace('150x150', '500x500') : null;

        // Audio — use media_preview_url (30s preview, always available)
        const audioUrl = track.media_preview_url || null;

        if (!audioUrl) {
          results.push({ title, status: 'skipped', reason: 'No audio URL' });
          continue;
        }

        // --- Step 2: Determine Category ---
        let categoryName = categoryOverride || null;
        if (!categoryName) {
          const lang = (track.language || '').toLowerCase();
          if (lang === 'tamil') categoryName = 'Tamil Hits';
          else if (lang === 'telugu') categoryName = 'Telugu Hits';
          else if (lang === 'hindi') categoryName = 'Hindi Hits';
          else if (lang === 'malayalam') categoryName = 'Malayalam Hits';
          else if (lang === 'kannada') categoryName = 'Kannada Hits';
          else categoryName = 'All Songs';
        }

        // --- Step 3: Upsert Singer ---
        const singer = await prisma.singer.upsert({
          where: { name: singerName },
          update: {},
          create: { name: singerName }
        });

        // --- Step 4: Upsert Category ---
        const category = await prisma.category.upsert({
          where: { name: categoryName },
          update: {},
          create: { name: categoryName }
        });

        // --- Step 5: Skip duplicate ---
        const existing = await prisma.song.findFirst({
          where: { title, singerId: singer.id }
        });
        if (existing) {
          results.push({ title, singer: singerName, status: 'skipped', reason: 'Already exists' });
          continue;
        }

        // --- Step 6: Insert Song ---
        const song = await prisma.song.create({
          data: {
            title,
            audioUrl,
            coverUrl,
            movie,
            isNew: true,
            singerId: singer.id,
            categoryId: category.id
          }
        });

        results.push({ title, singer: singerName, movie, category: categoryName, status: 'success', id: song.id });

      } catch (innerErr) {
        results.push({ title: track.title || '?', status: 'error', reason: innerErr.message });
      }
    }

    const inserted = results.filter(r => r.status === 'success').length;
    const skipped  = results.filter(r => r.status === 'skipped').length;
    const errors   = results.filter(r => r.status === 'error').length;

    res.json({ inserted, skipped, errors, songs: results });

  } catch (error) {
    console.error('AI Import error:', error.message);
    res.status(500).json({ error: 'AI Import failed: ' + error.message });
  }
});

// Delete a single song by ID
router.delete('/songs/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    // Remove the song file from disk if it's a local upload
    const song = await prisma.song.findUnique({ where: { id } });
    if (song) {
      const deleteFile = (url) => {
        if (url && url.includes('/uploads/')) {
          const filename = url.split('/uploads/')[1];
          const filepath = path.join(__dirname, '..', 'uploads', filename);
          if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
        }
      };
      deleteFile(song.audioUrl);
      deleteFile(song.coverUrl);
    }
    await prisma.song.delete({ where: { id } });
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error deleting song' });
  }
});

// Delete ALL songs
router.delete('/songs', async (req, res) => {
  try {
    // Remove all local upload files for songs
    const songs = await prisma.song.findMany();
    for (const song of songs) {
      const deleteFile = (url) => {
        if (url && url.includes('/uploads/')) {
          const filename = url.split('/uploads/')[1];
          const filepath = path.join(__dirname, '..', 'uploads', filename);
          if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
        }
      };
      deleteFile(song.audioUrl);
      deleteFile(song.coverUrl);
    }
    const { count } = await prisma.song.deleteMany();
    res.json({ success: true, deleted: count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error deleting all songs' });
  }
});

module.exports = router;

