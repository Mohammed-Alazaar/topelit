// routes/feed.js
const express = require('express');
const Article = require('../models/articles');
const validateLang = require('../middleware/validate-lang');
const router = express.Router();

// Validate :lang param on every route in this router
router.param('lang', validateLang);

router.get('/:lang/feed.xml', async (req, res, next) => {
  try {
    // Dynamically import Feed class from the ESM package
    const { Feed } = await import('feed');

    const lang = (req.params.lang || 'TR').toUpperCase();
    const langLower = lang.toLowerCase();
    const siteUrl = 'https://topelit.com';
    const langCodeMap = { EN: 'en', TR: 'tr' };

    const feed = new Feed({
      title: `TopElit Articles (${lang})`,
      description: 'Latest articles from TopElit',
      id: `${siteUrl}/${langLower}/`,
      link: `${siteUrl}/${langLower}/`,
      language: langCodeMap[lang] || 'tr',
      favicon: `${siteUrl}/assets/Imgs/logo/favicon.png`,
      generator: 'TopElit Feed',
    });

    const articles = await Article.find({ language: { $in: [lang, 'ALL'] } })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    articles.forEach(a => {
      const url = `${siteUrl}/${langLower}/articles/${a.slug}`;
      const image = a.thumbnail?.startsWith('http') ? a.thumbnail : (a.thumbnail ? `${siteUrl}${a.thumbnail}` : undefined);
      feed.addItem({
        title: a.title,
        id: url,
        link: url,
        description: a.summary || undefined,
        date: a.createdAt || new Date(),
        image,
        author: a.author ? [{ name: a.author }] : [{ name: 'TopElit' }],
        category: a.category ? [{ name: a.category }] : undefined
      });
    });

    res.set('Content-Type', 'application/rss+xml; charset=UTF-8');
    res.send(feed.rss2());

  } catch (err) {
    next(err);
  }
});

module.exports = router;
