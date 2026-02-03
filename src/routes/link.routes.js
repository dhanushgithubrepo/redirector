const express = require('express');
const { shortenUrl, redirectToOriginal, getAnalytics, getUserLinks } =
  require('../controllers/link.controller');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/shorten', auth, shortenUrl);
router.get('/:shortID', redirectToOriginal);
router.get('/api/analytics/:shortId', auth, getAnalytics);

// NEW: list current user's links
router.get('/api/links', auth, getUserLinks);

module.exports = router;