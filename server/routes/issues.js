const express = require('express');
const router = express.Router();
const { customAlphabet } = require('nanoid');
const Issue = require('../models/Issue');
const auth = require('../middleware/auth');

const nanoid = customAlphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 8);

// Report an issue
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, location, category, urgency } = req.body;
    const trackingId = 'CF-' + nanoid();
    const issue = await Issue.create({
      trackingId,
      title,
      description,
      location,
      category,
      urgency,
      reportedBy: req.user.id,
      reporterName: req.user.username,
      reporterEmail: req.user.email,
      reporterRole: req.user.role
    });
    res.status(201).json(issue);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get all issues (admin) or own issues (student/staff)
router.get('/', auth, async (req, res) => {
  try {
    const { category, urgency, status } = req.query;
    let filter = {};
    if (req.user.role !== 'admin') filter.reportedBy = req.user.id;
    if (category) filter.category = category;
    if (urgency) filter.urgency = urgency;
    if (status) filter.status = status;

    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Track by tracking ID (public-ish, requires login)
router.get('/track/:trackingId', auth, async (req, res) => {
  try {
    const issue = await Issue.findOne({ trackingId: req.params.trackingId.toUpperCase() });
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update issue status (admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const { status, adminNote } = req.body;
    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status, adminNote, updatedAt: Date.now() },
      { new: true }
    );
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json(issue);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
