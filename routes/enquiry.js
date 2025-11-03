const express = require('express');
const router = express.Router();
const Enquiry = require('../models/enquiry');
const auth = require('../middleware/auth');

// Public form API (no authentication)
router.post('/public', async (req, res) => {
  const { name, email, course_interest } = req.body;
  try {
    const enquiry = await Enquiry.create(name, email, course_interest);
    res.status(201).json(enquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Fetch unclaimed (public) enquiries
router.get('/public', auth, async (req, res) => {
  try {
    const enquiries = await Enquiry.getPublicEnquiries();
    res.json(enquiries);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Fetch claimed (private) enquiries for logged-in employee
router.get('/private', auth, async (req, res) => {
  try {
    const enquiries = await Enquiry.getClaimedEnquiries(req.employee.id);
    res.json(enquiries);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Claim an enquiry
router.post('/claim/:id', auth, async (req, res) => {
  try {
    const enquiry = await Enquiry.claimEnquiry(req.params.id, req.employee.id);
    res.json(enquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;