const Link = require('../models/Link');

// POST /shorten
async function shortenUrl(req, res) {
  try {
    const { url } = req.body;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'Invalid URL' });
    }

    const shortID = Math.random().toString(36).slice(2, 8);

    await Link.create({ shortCode: shortID, originalUrl: url, userId: req.user.id, });

    const baseUrl = `http://localhost:${process.env.PORT || 3000}`;
    const shortUrl = `${baseUrl}/${shortID}`;

    return res.status(201).json({ shortID, shortUrl, originalUrl: url });
  } catch (err) {
    console.error('Error in /shorten:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// GET /api/analytics/:shortId
async function getAnalytics(req, res) {
  try {
    const { shortId } = req.params;

    const link = await Link.findOne({ shortCode: shortId });

    if (!link) {
      return res.status(404).json({ error: 'Short ID not found' });
    }

    return res.json({
      shortCode: link.shortCode,
      totalClicks: link.totalClicks || 0,
      recentClicks: (link.clicks || []).slice(-10).reverse(),
    });
  } catch (err) {
    console.error('Error in getAnalytics:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// GET /:shortID
async function redirectToOriginal(req, res) {
  try {
    const { shortID } = req.params;

    const link = await Link.findOne({ shortCode: shortID });

    if (!link) {
      return res.status(404).json({ error: 'Short ID not found' });
    }
    return res.json({
      shortCode:link.shortCode,
      totalClicks:link.totalClicks || 0,
      recentclicks:link.clicks.slice(-10).reverse(),
    });
    return res.redirect(301, link.originalUrl);
  } catch (err) {
    console.error('Error in redirect route:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
// GET /api/links
async function getUserLinks(req, res) {
  try {
    const userId = req.user.id;

    const links = await Link.find({ userId }).sort({ createdAt: -1 });

    return res.json(
      links.map(link => ({
        shortCode: link.shortCode,
        shortUrl: `http://localhost:${process.env.PORT || 3000}/${link.shortCode}`,
        originalUrl: link.originalUrl,
        title: link.title || null,
        totalClicks: link.totalClicks || 0,
        createdAt: link.createdAt,
      }))
    );
  } catch (err) {
    console.error('Error in getUserLinks:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  shortenUrl,
  redirectToOriginal,
  getAnalytics,
  getUserLinks,
};
