const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// Create donation
router.post('/', async (req, res, next) => {
  try {
    const body = req.body;
    const required = ['category', 'title', 'location', 'contact'];
    for (const f of required) {
      if (!body[f]) return res.status(400).json({ error: `${f} is required` });
    }
    const donation = await Donation.create(body);
    res.status(201).json(donation);
  } catch (e) { next(e); }
});

// List donations (with optional filters)
router.get('/', async (req, res, next) => {
  try {
    const { status, category, q } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (q) {
      const rx = new RegExp(q, 'i');
      filter.$or = [{ title: rx }, { description: rx }, { location: rx }];
    }
    const donations = await Donation.find(filter).sort('-createdAt').limit(100);
    res.json(donations);
  } catch (e) { next(e); }
});

// Claim donation
router.patch('/:id/claim', async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { status: 'claimed' },
      { new: true }
    );
    if (!donation) return res.status(404).json({ error: 'Not found' });
    res.json(donation);
  } catch (e) { next(e); }
});

// Delete donation
router.delete('/:id', async (req, res, next) => {
  try {
    const result = await Donation.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

module.exports = router;
