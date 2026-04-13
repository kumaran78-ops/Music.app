const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// Get all categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await prisma.category.findMany();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching categories' });
  }
});

// Get all singers
router.get('/singers', async (req, res) => {
  try {
    const singers = await prisma.singer.findMany();
    res.json(singers);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching singers' });
  }
});

// Get new songs
router.get('/songs/new', async (req, res) => {
  try {
    const songs = await prisma.song.findMany({
      where: { isNew: true },
      include: { singer: true, category: true }
    });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching new songs' });
  }
});

// Get songs by category
router.get('/category/:id/songs', async (req, res) => {
  try {
    const songs = await prisma.song.findMany({
      where: { categoryId: parseInt(req.params.id) },
      include: { singer: true, category: true }
    });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching category songs' });
  }
});

// Get songs by singer
router.get('/singer/:id/songs', async (req, res) => {
  try {
    const songs = await prisma.song.findMany({
      where: { singerId: parseInt(req.params.id) },
      include: { singer: true, category: true }
    });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching singer songs' });
  }
});

// Get all songs (for home page display)
router.get('/songs/all', async (req, res) => {
  try {
    const songs = await prisma.song.findMany({
      include: { singer: true, category: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching songs' });
  }
});

// Search songs by title, singer name, movie or category
router.get('/songs/search', async (req, res) => {
  try {
    const q = req.query.q || '';
    if (!q.trim()) return res.json([]);
    const songs = await prisma.song.findMany({
      where: {
        OR: [
          { title: { contains: q } },
          { movie: { contains: q } },
          { singer: { name: { contains: q } } },
          { category: { name: { contains: q } } }
        ]
      },
      include: { singer: true, category: true },
      take: 30
    });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: 'Error searching songs' });
  }
});

// Create Playlist
router.post('/playlists', async (req, res) => {
  try {
    const { name, userId } = req.body;
    const playlist = await prisma.playlist.create({
      data: { name, userId }
    });
    res.json(playlist);
  } catch (error) {
    res.status(500).json({ error: 'Error creating playlist' });
  }
});

// Get Playlists for User
router.get('/playlists/user/:id', async (req, res) => {
  try {
    const playlists = await prisma.playlist.findMany({
      where: { userId: parseInt(req.params.id) },
      include: { songs: true }
    });
    res.json(playlists);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching playlists' });
  }
});

module.exports = router;

