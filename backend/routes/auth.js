const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

router.post('/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name }
    });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    console.error('Signup Error:', error);
    res.status(500).json({ error: 'Error creating user. ' + (error.message || '') });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: 'wrong password' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'wrong password' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    res.status(500).json({ error: 'Error logging in' });
  }
});

// --- Phone Auth Logic (Simulated OTP) ---
const otpStore = new Map(); // Store OTPs in memory for the demo

router.post('/send-otp', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'Phone number is required' });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes validity
    
    otpStore.set(phone, { otp, expiresAt });
    
    // In a real app, send OTP via Twilio/SNS here.
    console.log(`\n\n🟢 [SIMULATED SMS] OTP for ${phone} is: ${otp}\n\n`);

    res.json({ message: 'OTP sent successfully. Check your server terminal!' });
  } catch (error) {
    res.status(500).json({ error: 'Error sending OTP' });
  }
});

router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp } = req.body;
    
    const stored = otpStore.get(phone);
    if (!stored || stored.otp !== otp || Date.now() > stored.expiresAt) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // OTP verified, remove from store
    otpStore.delete(phone);

    // Find or create user
    let user = await prisma.user.findUnique({ where: { phoneNumber: phone } });
    if (!user) {
      user = await prisma.user.create({
        data: { 
          phoneNumber: phone, 
          name: `User ${phone.slice(-4)}` 
        }
      });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    res.json({ token, user });
  } catch (error) {
    console.error('OTP Verification Error:', error);
    res.status(500).json({ error: 'Error verifying OTP' });
  }
});

module.exports = router;
