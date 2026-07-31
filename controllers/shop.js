const path = require('path');
const Product = require('../models/product');
const express = require('express');
const User = require('../models/user');
const Article = require('../models/articles');
const WarrantyRegistration = require('../models/warrantyRegistration'); // Add at the top
const TechnicalService = require('../models/technicalService'); // make sure path is correct
const ContactUs = require('../models/contactUs');
const Industry = require('../models/IndustryPage');
const mongoose = require('mongoose');
const CatalogCategory = require('../models/CatalogCategory'); // Add this line to import the order model

const Slideshow = require('../models/slideshow');
const Testimonial = require('../models/testimonial'); // ✅ Make sure this is imported at the top
const axios = require('axios'); // ✅ Import axios for HTTP requests
const { RECAPTCHA_ENABLED } = require('../config/recaptcha');
const geoip = require('geoip-lite');

const cloudinary = require('../util/cloudinaryConfig');

// New page models
const Quote = require('../models/quote');
const DistributorApplication = require('../models/distributorApplication');
const FAQ = require('../models/faq');
const CaseStudy = require('../models/caseStudy');
const Glossary = require('../models/glossary');
const GlossaryCategory = require('../models/GlossaryCategory');
// notifyInternal is available from the existing require at line ~1544 in this file

const allanguages = ['EN', 'TR'];
const Accessory   = require('../models/accessory');




const seoData = require('../util/seoData'); // adjust path based on your folder

exports.getStaticPage = (req, res) => {
    const slug = req.params.slug || 'index'; // e.g. 'contact', 'company', 'incubator-di120-touch-screen'
    const lang = req.query.lang?.toUpperCase() || 'TR';

    const meta = seoData[slug] || {
        title: 'TopElit | Laboratory Equipment',
        description: 'Manufacturer of high-quality incubators, ovens, and water stills for global laboratories.'
    };

    res.render('customer/page', {
        pageSlug: slug,
        lang,
        meta
    });
};





exports.getHomePage = async (req, res, next) => {
    try {
        const lang    = (req.params.lang || req.query.lang || 'TR').toUpperCase();
        const langKey = lang.toLowerCase();




        const t = {
            EN: {
                featured: "Featured Products",
                articles: "Articles",
                industries: "Industries",
                about: "About Us",
                vision: "Our Vision",
                mission: "Our Mission",
                values: "Our Values",
                tab1Title: "Innovative Excellence",
                tab1Subtitle: "Pushing technology with superior design.",
                tab1Desc: "We believe that the products and services we provide will enable our partners to be a global leader in laboratory and medical equipment, known for our innovation, quality, and customer-focused approach.",
                tab2Title: "Global Leadership",
                tab2Subtitle: "Innovation, quality, and customer-driven success.",
                tab2Desc: "We aim to empower professionals in science and healthcare with advanced, reliable, and user-friendly equipment, driving progress and improving outcomes.",
                tab3Title: "Integrity and Responsibility",
                tab3Subtitle: "Empowering change through ethical commitment.",
                tab3Desc: ` <b>Innovation:</b> Continuously pushing the boundaries of technology to create cutting-edge solutions.<br><b>Quality:</b> Upholding the highest standards in product design, manufacturing, and performance.`,
                industries: "Industries",
                industriesList: {
                    chemical: "Chemical industry",
                    food: "Food and Beverage Industry",
                    biotech: "Biotechnology and Life Sciences",
                    pharma: "Pharmaceutical industry"
                },
            },
            TR: {
                featured: "Öne Çıkan Ürünler",
                articles: "Makaleler",
                industries: "Endüstriler",
                about: "Hakkımızda",
                vision: "Vizyonumuz",
                mission: "Misyonumuz",
                values: "Değerlerimiz",
                tab1Title: "Yenilikçi Mükemmellik",
                tab1Subtitle: "Üstün tasarımla teknolojiyi ileriye taşıyoruz.",
                tab1Desc: "Ürün ve hizmetlerimizin, ortaklarımızın yenilik, kalite ve müşteri odaklı yaklaşımıyla tanınan laboratuvar ve tıbbi ekipmanlarda küresel lider olmalarını sağlayacağına inanıyoruz.",
                tab2Title: "Küresel Liderlik",
                tab2Subtitle: "Yenilik, kalite ve müşteri odaklı başarı.",
                tab2Desc: "Bilim ve sağlık profesyonellerini gelişmiş, güvenilir ve kullanıcı dostu ekipmanlarla güçlendirerek ilerlemeyi teşvik etmeyi ve sonuçları iyileştirmeyi hedefliyoruz.",
                tab3Title: "Dürüstlük ve Sorumluluk",
                tab3Subtitle: "Etik taahhütle değişimi güçlendirmek.",
                tab3Desc: `<b>Yenilik:</b> Kesintisiz olarak teknolojinin sınırlarını zorlayarak öncü çözümler yaratmak.<br><b>Kalite:</b> Ürün tasarımı, üretimi ve performansında en yüksek standartları korumak.`,
                industries: "Endüstriler",
                industriesList: {
                    chemical: "Kimya Endüstrisi",
                    food: "Gıda ve İçecek Endüstrisi",
                    biotech: "Biyoteknoloji ve Yaşam Bilimleri",
                    pharma: "İlaç Endüstrisi"
                },
            },
        };


        // Fetch all non-draft products; we'll filter by language publish below
       // ✅ Only fetch what you need for homepage cards
const [products, rawSlides, rawArticles] = await Promise.all([
  Product.find({ isDraft: false })
    .select([
      'slug',
      'ProductThumbnail',
      'Language.EN',
      'Language.TR'
    ])
    .sort({ createdAt: 1 })   // oldest added first
    .limit(12)                // show max 12 featured products
    .lean(),
  Slideshow.find({ [`translations.${langKey}.status`]: 'published' })
    .sort({ createdAt: -1 })
    .limit(5)
    .lean(),
  Article.find({ [`translations.${langKey}.status`]: 'published' })
    .sort({ createdAt: -1 })
    .limit(6)
    .lean(),
]);


        // Map slides to flat structure for the template
        const slides = rawSlides.map(s => ({
            _id:         s._id,
            image:       s.image,
            title:       s.translations?.[langKey]?.title       || '',
            desc:        s.translations?.[langKey]?.desc        || '',
            buttonLabel: s.translations?.[langKey]?.buttonLabel || '',
            buttonLink:  s.translations?.[langKey]?.buttonLink  || ''
        }));

        // Map articles to flat structure for the template
        const articles = rawArticles.map(a => ({
            _id:       a._id,
            thumbnail: a.thumbnail,
            title:     a.translations?.[langKey]?.title || '',
            slug:      a.translations?.[langKey]?.slug  || '',
            summary:   a.translations?.[langKey]?.summary || '',
            body:      a.translations?.[langKey]?.body  || ''
        }));

        // Keep only products that are PUBLISHED in current language
        const publishedProducts = products.filter(p => {
            const langBlock = p?.Language?.[lang]?.[0];
            return !!(langBlock && langBlock.publish === true);
        });

        const rawIndustries = await Industry.find({ isDraft: false })
            .sort({ createdAt: 1 })
            .limit(4)
            .lean();

        const industryCards = rawIndustries.map(ind => {
            const langData = ind.Language?.[lang]?.[0] || {};
            return {
                slug: ind.slug,
                image: ind.sharedImages?.introImage || '/assets/Imgs/default.jpg',
                title: langData.slideTitle || ind.slug,
                description: langData.slideDesc || ''
            };
        });

        res.render('customer/Home-page', {
            pageTitle: 'Home',
            path: '/',
            products: publishedProducts,     // 🔴 pass filtered list
            slides,
            articles,
            lang,
            industryCards,
            t: t[lang] || t.TR
        });

    } catch (err) {
        console.error('Error loading home page:', err);
        res.redirect('/');
    }
};


// You can move this object outside the function if you want (better for performance)
// const homeTranslations = {
//     EN: {
//         featured: "Featured Products",
//         articles: "Articles",
//         industries: "Industries",
//         about: "About Us",
//         vision: "Our Vision",
//         mission: "Our Mission",
//         values: "Our Values",
//         tab1Title: "Innovative Excellence",
//         tab1Subtitle: "Pushing technology with superior design.",
//         tab1Desc: "We believe that the products and services we provide will enable our partners to be a global leader in laboratory and medical equipment, known for our innovation, quality, and customer-focused approach.",
//         tab2Title: "Global Leadership",
//         tab2Subtitle: "Innovation, quality, and customer-driven success.",
//         tab2Desc: "We aim to empower professionals in science and healthcare with advanced, reliable, and user-friendly equipment, driving progress and improving outcomes.",
//         tab3Title: "Integrity and Responsibility",
//         tab3Subtitle: "Empowering change through ethical commitment.",
//         tab3Desc: ` <b>Innovation:</b> Continuously pushing the boundaries of technology to create cutting-edge solutions.<br><b>Quality:</b> Upholding the highest standards in product design, manufacturing, and performance.`,
//         industries: "Industries",
//         industriesList: {
//             chemical: "Chemical industry",
//             food: "Food and Beverage Industry",
//             biotech: "Biotechnology and Life Sciences",
//             pharma: "Pharmaceutical industry"
//         },
//     },
//     ES: {
//         featured: "Productos Destacados",
//         articles: "Artículos",
//         industries: "Industrias",
//         about: "Sobre Nosotros",
//         vision: "Nuestra Visión",
//         mission: "Nuestra Misión",
//         values: "Nuestros Valores",
//         tab1Title: "Excelencia Innovadora",
//         tab1Subtitle: "Impulsando la tecnología con diseño superior.",
//         tab1Desc: "Creemos que los productos y servicios que ofrecemos permitirán a nuestros socios ser líderes globales en equipos de laboratorio y médicos, reconocidos por nuestra innovación, calidad y enfoque en el cliente.",
//         tab2Title: "Liderazgo Global",
//         tab2Subtitle: "Innovación, calidad y éxito orientado al cliente.",
//         tab2Desc: "Nuestro objetivo es empoderar a los profesionales de la ciencia y la salud con equipos avanzados, confiables y fáciles de usar, impulsando el progreso y mejorando los resultados.",
//         tab3Title: "Integridad y Responsabilidad",
//         tab3Subtitle: "Empoderando el cambio mediante el compromiso ético.",
//         tab3Desc: `<b>Innovación:</b> Superar continuamente los límites de la tecnología para crear soluciones innovadoras.<br><b>Calidad:</b> Mantener los más altos estándares en el diseño, fabricación y rendimiento del producto.`,
//         industries: "Industrias",
//         industriesList: {
//             chemical: "Industria química",
//             food: "Industria alimentaria y de bebidas",
//             biotech: "Biotecnología y ciencias de la vida",
//             pharma: "Industria farmacéutica"
//         },
//     },
//     DE: {
//         featured: "Empfohlene Produkte",
//         articles: "Artikel",
//         industries: "Branchen",
//         about: "Über Uns",
//         vision: "Unsere Vision",
//         mission: "Unsere Mission",
//         values: "Unsere Werte",
//         tab1Title: "Innovative Exzellenz",
//         tab1Subtitle: "Technologie mit überragendem Design vorantreiben.",
//         tab1Desc: "Wir glauben, dass unsere Produkte und Dienstleistungen unseren Partnern helfen, weltweit führend in Labor- und Medizintechnik zu werden – bekannt für Innovation, Qualität und Kundenorientierung.",
//         tab2Title: "Globale Führung",
//         tab2Subtitle: "Innovation, Qualität und kundengesteuerter Erfolg.",
//         tab2Desc: "Unser Ziel ist es, Fachkräfte in Wissenschaft und Gesundheitswesen mit fortschrittlichen, zuverlässigen und benutzerfreundlichen Geräten auszustatten und Fortschritte zu fördern.",
//         tab3Title: "Integrität und Verantwortung",
//         tab3Subtitle: "Veränderung durch ethisches Engagement fördern.",
//         tab3Desc: '<b>Innovation:</b> Continuously pushing the boundaries of technology to create cutting-edge solutions.<br><b>Quality:</b> Upholding the highest standards in product design, manufacturing, and performance.',
//         industries: "Branchen",
//         industriesList: {
//             chemical: "Chemische Industrie",
//             food: "Lebensmittel- und Getränkeindustrie",
//             biotech: "Biotechnologie und Lebenswissenschaften",
//             pharma: "Pharmazeutische Industrie"
//         },
//     },
//     TR: {
//         featured: "Öne Çıkan Ürünler",
//         articles: "Makaleler",
//         industries: "Endüstriler",
//         about: "Hakkımızda",
//         vision: "Vizyonumuz",
//         mission: "Misyonumuz",
//         values: "Değerlerimiz",
//         tab1Title: "Yenilikçi Mükemmellik",
//         tab1Subtitle: "Üstün tasarımla teknolojiyi ileriye taşıyoruz.",
//         tab1Desc: "Ürün ve hizmetlerimizin, ortaklarımızın yenilik, kalite ve müşteri odaklı yaklaşımıyla tanınan laboratuvar ve tıbbi ekipmanlarda küresel lider olmalarını sağlayacağına inanıyoruz.",
//         tab2Title: "Küresel Liderlik",
//         tab2Subtitle: "Yenilik, kalite ve müşteri odaklı başarı.",
//         tab2Desc: "Bilim ve sağlık profesyonellerini gelişmiş, güvenilir ve kullanıcı dostu ekipmanlarla güçlendirerek ilerlemeyi teşvik etmeyi ve sonuçları iyileştirmeyi hedefliyoruz.",
//         tab3Title: "Dürüstlük ve Sorumluluk",
//         tab3Subtitle: "Etik taahhütle değişimi güçlendirmek.",
//         tab3Desc: `<b>Yenilik:</b> Kesintisiz olarak teknolojinin sınırlarını zorlayarak öncü çözümler yaratmak.<br><b>Kalite:</b> Ürün tasarımı, üretimi ve performansında en yüksek standartları korumak.`,
//         industries: "Endüstriler",
//         industriesList: {
//             chemical: "Kimya Endüstrisi",
//             food: "Gıda ve İçecek Endüstrisi",
//             biotech: "Biyoteknoloji ve Yaşam Bilimleri",
//             pharma: "İlaç Endüstrisi"
//         },
//     },
//     FR: {
//         featured: "Produits en Vedette",
//         articles: "Articles",
//         industries: "Industries",
//         about: "À Propos de Nous",
//         vision: "Notre Vision",
//         mission: "Notre Mission",
//         values: "Nos Valeurs",
//         tab1Title: "Excellence Innovante",
//         tab1Subtitle: "Pousser la technologie avec un design supérieur.",
//         tab1Desc: "Nous croyons que les produits et services que nous fournissons permettront à nos partenaires de devenir un leader mondial dans les équipements de laboratoire et médicaux, connus pour notre innovation, notre qualité et notre approche axée sur le client.",
//         tab2Title: "Leadership Mondial",
//         tab2Subtitle: "Innovation, qualité et succès axé sur le client.",
//         tab2Desc: "Nous visons à autonomiser les professionnels de la science et des soins de santé avec des équipements avancés, fiables et conviviaux, stimulant le progrès et améliorant les résultats.",
//         tab3Title: "Intégrité et Responsabilité",
//         tab3Subtitle: "Favoriser le changement grâce à un engagement éthique.",
//         tab3Desc: `<b>Innovation :</b> Repousser continuellement les limites de la technologie pour créer des solutions de pointe.<br><b>Qualité :</b> Maintenir les normes les plus élevées en matière de conception, de fabrication et de performance des produits.`,
//         industries: "Industries",
//         industriesList: {
//             chemical: "Industrie Chimique",
//             food: "Industrie Alimentaire et des Boissons",
//             biotech: "Biotechnologie et Sciences de la Vie",
//             pharma: "Industrie Pharmaceutique"
//         }
//     }
// };

// exports.getHomePage = async (req, res, next) => {
//     try {
//         const supportedLangs = ['EN', 'TR'];

//         // Prefer lang from navbar middleware, fall back to params/query
//         const langFromMiddleware = (res.locals.lang || '').toUpperCase();
//         const rawLang = (req.params.lang || req.query.lang || 'TR').toUpperCase();
//         const candidateLang = langFromMiddleware || rawLang;
//         const lang = supportedLangs.includes(candidateLang) ? candidateLang : 'EN';

//         const t = homeTranslations[lang] || homeTranslations.TR;

//         const t0 = Date.now();

//         // Fetch everything in parallel (including industries)
//         const [products, slides, articles, rawIndustries] = await Promise.all([
//             // ✅ Only non-draft AND published in this language
//             Product.find({
//                 isDraft: false,
//                 [`Language.${lang}`]: { $elemMatch: { publish: true } }
//             })
//                 .select([
//                     'slug',
//                     'ProductThumbnail',
//                     `Language.${lang}`,
//                     'Language.EN'
//                 ])
//                 .lean(),

//             Slideshow.find({ $or: [{ language: lang }, { language: 'ALL' }] })
//                 .sort({ createdAt: -1 })
//                 .lean(),

//             Article.find({ $or: [{ language: lang }, { language: 'ALL' }] })
//                 .sort({ createdAt: -1 })
//                 .limit(10)
//                 .lean(),

//             Industry.find({ isDraft: false })
//                 .sort({ createdAt: 1 })
//                 .limit(4)
//                 .lean()
//         ]);

//         // Industries -> cards
//         const industryCards = rawIndustries.map(ind => {
//             const langData = ind.Language?.[lang]?.[0] || {};
//             return {
//                 slug: ind.slug,
//                 image: ind.sharedImages?.introImage || '/assets/Imgs/default.jpg',
//                 title: langData.slideTitle || ind.slug,
//                 description: langData.slideDesc || ''
//             };
//         });

//         const elapsed = Date.now() - t0;
//         console.log(`🧩 getHomePage controller took ${elapsed} ms`);

//         res.render('customer/Home-page', {
//             pageTitle: 'TopElit – Scientific Equipment for Modern Labs',
//             path: '/',
//             products,        // already filtered to published in this lang
//             slides,
//             articles,
//             lang,
//             industryCards,
//             t
//         });

//     } catch (err) {
//         console.error('Error loading home page:', err);
//         next(err);
//     }
// };




exports.getProducts = async (req, res, next) => {
  try {
    // 1) Build filters
    const filters = {};

    if (req.query.Company && req.query.Company !== 'all') {
      filters.Company = req.query.Company;
    }

    if (req.query.color && req.query.color !== 'all') {
      filters.color = req.query.color;
    }

    if (req.query.category && req.query.category !== 'all') {
      filters.category = req.query.category;
    }

    if (req.query.InternalMemory && req.query.InternalMemory !== 'all') {
      filters.InternalMemory = req.query.InternalMemory;
    }

    if (req.query.minPrice || req.query.maxPrice) {
      filters.Productprice = {};
      if (req.query.minPrice) {
        filters.Productprice.$gte = parseFloat(req.query.minPrice);
      }
      if (req.query.maxPrice) {
        filters.Productprice.$lte = parseFloat(req.query.maxPrice);
      }
    }

    // 2) Base query – only select what you really need
    let productQuery = Product.find(filters)
      .select('ProductName Productprice productThumbnail quantity Company color')
      .lean(); // ✅ lean for faster read

    // 3) Sorting
    if (req.query.sort === 'price-asc') {
      productQuery = productQuery.sort({ Productprice: 1 });
    } else if (req.query.sort === 'price-desc') {
      productQuery = productQuery.sort({ Productprice: -1 });
    }

    // 4) Run products + categories in parallel
    const [products, categories] = await Promise.all([
      productQuery.exec(),
      Category.find().lean().exec()
    ]);

    // 5) Cart count (for both logged in / not logged in)
    let cartItemCount = 0;
    let likedItems = [];
    let role;

    if (req.user) {
      cartItemCount = (req.user.cart?.items || [])
        .reduce((count, item) => count + (item.quantity || 0), 0);

      const populatedUser = await req.user.populate('likedItems');
      likedItems = (populatedUser.likedItems || []).map(item => item._id.toString());
      role = populatedUser.role;
    }

    // 6) Render once
    res.render('customer/products-page', {
      prods: products,
      categories,
      cartItemCount,
      pageTitle: 'Products',
      path: '/Products',
      role,
      likedItems,
      isAuthenticated: req.session?.isLoggedIn || false
    });

  } catch (err) {
    console.error('getProducts error:', err);
    return next(err); // let your 500 handler render the error page
  }
};




exports.getProduct = (req, res, next) => {
    const prodId = req.params.productId;
    Product.findById(prodId)
        .then(product => {
            let cartItemCount = 0;
            if (req.user) {
                cartItemCount = req.user.cart.items.reduce((count, item) => count + item.quantity, 0);
            }
            if (!req.user) {
                // If the user is not authenticated, render the page without the role
                return res.render('customer/product-details', {
                    product: product,
                    cartItemCount: cartItemCount,
                    pageTitle: product.ProductName,
                    path: '/products',
                    role: null,
                    isAuthenticated: null
                });
            }
            return req.user.populate('role')
                .then(user => {
                    res.render('customer/product-details', {
                        product: product,
                        cartItemCount: cartItemCount,
                        pageTitle: product.ProductName,
                        path: '/products',
                        role: user.role,
                        isAuthenticated: req.session.isLoggedIn
                    });
                });
        })
        .catch(err => {
            console.error(err);
            res.redirect('/');
        });
};



const Fuse = require('fuse.js');

// Normalize language access
const getLangBlock = (langObj, lang) => {
    if (!langObj || typeof langObj !== 'object') return undefined;
    const matchKey = Object.keys(langObj).find(k => k.toUpperCase() === lang.toUpperCase());
    return langObj[matchKey]?.[0]; // your schema stores each lang as [ { ... } ]
};

// Search index cache — rebuilt at most once per 10 minutes per language
const _searchCache = {};
const SEARCH_CACHE_TTL_MS = 10 * 60 * 1000;

async function _buildSearchIndex(lang) {
    const [products, articles] = await Promise.all([
        Product.find({ isDraft: false })
            .select(['slug', 'Models.slug', 'Models.isPublished', `Language.${lang}`, `Models.Language.${lang}`, 'Language.TR', 'Models.Language.TR'])
            .lean(),
        Article.find({ [`translations.${lang.toLowerCase()}.status`]: 'published' })
          .select([`translations.${lang.toLowerCase()}.title`, `translations.${lang.toLowerCase()}.slug`])
          .lean()
    ]);

    const searchableData = [];

    for (const product of products) {
        const pLang = getLangBlock(product.Language, lang);
        if (pLang && pLang.ProductName) {
            searchableData.push({
                type: 'product',
                name: pLang.ProductName,
                url: `/${lang}/products/${product.slug}`
            });
        }
        for (const model of product.Models || []) {
            if (!model.isPublished) continue;
            const mLang = getLangBlock(model.Language, lang);
            if (mLang && mLang.ModelName) {
                searchableData.push({
                    type: 'model',
                    name: mLang.ModelName,
                    url: `/${lang}/products/${product.slug}/${model.slug}`
                });
            }
        }
    }

    for (const article of articles) {
        const tr = article.translations?.[lang.toLowerCase()];
        if (tr && tr.title) {
            searchableData.push({
                type: 'article',
                name: tr.title,
                url: `/${lang}/articles/${tr.slug}`
            });
        }
    }

    return new Fuse(searchableData, { keys: ['name'], threshold: 0.4, includeScore: true });
}

exports.search = async (req, res) => {
    const query = req.query.q?.trim();
    const lang = (req.query.lang || 'TR').toUpperCase();

    if (!query || query.length < 2) return res.json([]);

    try {
        const now = Date.now();
        const cached = _searchCache[lang];
        if (!cached || (now - cached.ts) > SEARCH_CACHE_TTL_MS) {
            _searchCache[lang] = { fuse: await _buildSearchIndex(lang), ts: now };
        }

        const results = _searchCache[lang].fuse.search(query)
            .sort((a, b) => a.score - b.score)
            .map(r => r.item);

        const grouped = { product: [], model: [], article: [] };
        for (const item of results) {
            if (grouped[item.type].length < 5) grouped[item.type].push(item);
        }

        return res.json([...grouped.product, ...grouped.model, ...grouped.article]);
    } catch (err) {
        console.error('🔴 Fuse.js Search Error:', err);
        return res.status(500).json({ message: 'Search error' });
    }
};






exports.getProductDetails = async (req, res, next) => {
  try {
    const { productSlug } = req.params;

    // 1) Normalize language
    const rawLang = req.params.lang || req.query.lang || 'TR';
    const selectedLang = String(rawLang).toUpperCase();

    const supportedLangs = ['EN', 'TR'];
    const langKey = supportedLangs.includes(selectedLang) ? selectedLang : 'TR';

    // 2) Fetch product (lean + minimal projection if you want even more perf)
    const product = await Product.findOne({ slug: productSlug }).lean();

    if (!product) {
      // Use your 404 template
      return res.status(404).render('404', {
        pageTitle: 'Not found',
        path: '/404',
        isAuthenticated: req.session?.isLoggedIn || false
      });
    }

    const langData = product.Language?.[langKey]?.[0];
    const trData = product.Language?.TR?.[0];

    // 3) Available languages (where product is published)
    const availableLangs = supportedLangs.filter(
      L => product?.Language?.[L]?.[0]?.publish === true
    );

    // 4) If product is not published in current language -> show switch page
    if (!langData || langData.publish !== true) {
      const sortedAvailable = availableLangs.sort((a, b) =>
        a === 'TR' ? -1 : b === 'TR' ? 1 : 0
      );

      const langNames = {
        EN: 'English',
        TR: 'Türkçe',
      };

      const links = sortedAvailable.map(L => ({
        code: L,
        url: `/${L}/products/${product.slug}`,
        name: langNames[L] || L
      }));

      return res.status(200).render('customer/product-not-available', {
        pageTitle: 'Product Unavailable',
        lang: langKey,
        productSlug: product.slug,
        links,
        hasAny: links.length > 0,
        products: res.locals.navProducts || []
      });
    }

    // 5) SEO meta & tags (with TR fallback)
    const metaForLang =
      (product.meta && (product.meta[langKey] || product.meta.TR)) || {};
    const tagsForLang =
      (product.tags && (product.tags[langKey] || product.tags.TR)) || [];

    const stripHtml = (s) =>
      String(s || '')
        .replace(/<\/?[^>]+(>|$)/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    const productNameBase =
      langData?.ProductName || trData?.ProductName || 'Product';
    const descBase = stripHtml(
      langData?.ProductDesc || trData?.ProductDesc || ''
    );

    const metaTitle =
      (metaForLang.title && metaForLang.title.trim()) ||
      `${productNameBase} | TopElit`;

    const metaDescription =
      (metaForLang.description && metaForLang.description.trim()) ||
      descBase.slice(0, 160) ||
      `Discover ${productNameBase} from TopElit – reliable laboratory equipment for modern labs.`;

    const keywordsArray = Array.isArray(tagsForLang)
      ? tagsForLang.slice(0, 12)
      : [];
    const keywordsCsv = keywordsArray.join(', ');

    // 6) Filter models for current language
    // show model if:
    // - current language publish === true OR
    // - TR publish === true OR
    // - model-level isPublished === true
    const modelsForLang = (product.Models || []).filter((m) => {
      const langBlock = m?.Language?.[langKey]?.[0];
      const trBlock = m?.Language?.TR?.[0];
      return (
        langBlock?.publish === true ||
        trBlock?.publish === true ||
        m?.isPublished === true
      );
    });

    // Debug if needed
    console.debug(
      '[ProductDetails] slug=%s lang=%s models=%d',
      product.slug,
      langKey,
      modelsForLang.length
    );

    const navProducts = res.locals.navProducts || [];

    // 7) Render
    return res.render('customer/product-details', {
      product,
      lang: langKey,
      translation: langData || trData,
      models: modelsForLang,
      products: navProducts,
      metaTitle,
      metaDescription,
      keywordsCsv,
      keywordsArray
    });
  } catch (err) {
    console.error('getProductDetails error:', err);
    return next(err); // let your global 500 handler render the error page
  }
};


        const modelPageTranslations  = {
            EN: {
                overviewTitle: 'Overview',
                industriesTitle: 'Industries',
                specsTitle: 'Technical Specifications',
                accessoriesTitle: 'Accessories',
                accessoriesViewBtn: 'View',
                downloadsTitle: 'Downloads',
                noDownloads: 'No downloads available in this language.',
                descriptionTab: 'Description',
                specsTab: 'Technical Specifications',
                downloadsTab: 'Downloads',
                reviewsTab: 'Reviews',
                articleNumberLabel: 'Article Number',
                brandLabel: 'Brand',
                priceLabel: 'Price',
                priceInclTaxLabel: 'Price (Include Tax)',
                getAQuoteBtn: 'Get a Quote',
                orderViaWhatsappBtn: 'Order via WhatsApp',
                noReviews: 'No reviews yet for this model.',
                whatsappMessageTemplate: "Hi, I'd like to request a quote for {name} – {url}",
            },
            TR: {
                overviewTitle: 'Genel Bakış',
                industriesTitle: 'Sektörler',
                specsTitle: 'Teknik Özellikler',
                accessoriesTitle: 'Aksesuarlar',
                accessoriesViewBtn: 'İncele',
                downloadsTitle: 'İndirmeler',
                noDownloads: 'Bu dilde mevcut indirme yok.',
                descriptionTab: 'Açıklama',
                specsTab: 'Teknik Özellikler',
                downloadsTab: 'İndirmeler',
                reviewsTab: 'Yorumlar',
                articleNumberLabel: 'Ürün Kodu',
                brandLabel: 'Marka',
                priceLabel: 'Fiyat',
                priceInclTaxLabel: 'Fiyat (KDV Dahil)',
                getAQuoteBtn: 'Teklif İste',
                orderViaWhatsappBtn: "WhatsApp'tan Sipariş Ver",
                noReviews: 'Bu model için henüz yorum yok.',
                whatsappMessageTemplate: 'Merhaba, {name} için fiyat teklifi almak istiyorum – {url}',
            },
        };

exports.getModelDetailsPage = async (req, res, next) => {
  try {
    const { lang, productSlug, modelSlug } = req.params;

    const supportedLangs = allanguages; // e.g. ['EN', 'TR']
    const rawLang = (lang || req.query.lang || 'TR').toUpperCase();
    const selectedLang = supportedLangs.includes(rawLang) ? rawLang : 'TR';

    // ✅ 1) Fetch ONLY the product + the single matching model
    const projection = {
      slug: 1,
      'Language.TR': 1,
      'Models.$': 1    // only the matched model is returned
    };
    // also include selected language for product title (if not TR)
    if (selectedLang !== 'TR') {
      projection[`Language.${selectedLang}`] = 1;
    }

    const product = await Product.findOne(
      { slug: productSlug, 'Models.slug': modelSlug },
      projection
    ).lean();

    if (!product || !product.Models || product.Models.length === 0) {
      return res.status(404).render('404', {
        pageTitle: 'Not found',
        path: '/404',
        isAuthenticated: req.session?.isLoggedIn || false
      });
    }

    const model = product.Models[0];

    // If model itself is not published at all -> 404
    if (model.isPublished === false) {
      return res.status(404).render('404', {
        pageTitle: 'Not found',
        path: '/404',
        isAuthenticated: req.session?.isLoggedIn || false
      });
    }

    // 2) Published languages for this model
    const availableLangs = (supportedLangs || []).filter(
      L => model?.Language?.[L]?.[0]?.publish === true
    );

    // 3) Current language gate: if NOT published -> friendly "switch language" page
    const currentLangData = model?.Language?.[selectedLang]?.[0];
    const turkishLangData = model?.Language?.TR?.[0];

    if (!currentLangData || currentLangData.publish !== true) {
      const sortedAvailable = availableLangs.sort((a, b) =>
        a === 'TR' ? -1 : b === 'TR' ? 1 : 0
      );

      const langNames = {
        EN: 'English',
        TR: 'Türkçe',
      };

      const links = sortedAvailable.map(L => ({
        code: L,
        url: `/${L}/products/${product.slug}/${model.slug}`,
        name: langNames[L] || L
      }));

      return res.status(200).render('customer/model-not-available', {
        pageTitle: 'Model Unavailable',
        lang: selectedLang,
        productSlug: product.slug,
        modelSlug: model.slug,
        links,
        hasAny: links.length > 0,
        products: res.locals.navProducts || []
      });
    }

    // 4) Product language (for product name)
    const productLangData =
      product.Language?.[selectedLang]?.[0] || product.Language?.TR?.[0];

    // 5) SEO (meta + tags) with TR fallback
    const metaForLang =
      (model.meta && (model.meta[selectedLang] || model.meta.TR)) || {};
    const tagsForLang =
      (model.tags && (model.tags[selectedLang] || model.tags.TR)) || [];

    const modelNameBase =
      currentLangData?.ModelName || turkishLangData?.ModelName || 'Model';
    const productNameBase =
      productLangData?.ProductName || 'TopElit Product';

    const stripHtml = (s) =>
      String(s || '')
        .replace(/<\/?[^>]+(>|$)/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    const descBase = stripHtml(
      currentLangData?.ModelDesc || turkishLangData?.ModelDesc || ''
    );

    const metaTitle =
      (metaForLang.title && metaForLang.title.trim()) ||
      `${modelNameBase} – ${productNameBase} | TopElit`;

    const metaDescription =
      (metaForLang.description && metaForLang.description.trim()) ||
      descBase.slice(0, 160) ||
      `Discover ${modelNameBase} for ${productNameBase} by TopElit.`;

    const keywordsArray = Array.isArray(tagsForLang) ? tagsForLang : [];
    const keywordsCsv = keywordsArray.join(', ');

    // 6) Translations for UI labels (Description / Specs / Downloads / Reviews / etc.)
    const t = modelPageTranslations[selectedLang] || modelPageTranslations.TR;

    const navProducts = res.locals.navProducts || [];
    const modelLangKey = selectedLang.toLowerCase();

    // 8b) Price formatting (hidden entirely when no price was set)
    let priceFormatted;
    if (typeof model.price === 'number' && Number.isFinite(model.price)) {
      if (model.currency === 'EURO') {
        priceFormatted = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(model.price) + ' €';
      } else if (model.currency === 'USD') {
        priceFormatted = '$' + new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(model.price);
      } else {
        priceFormatted = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(model.price) + ' TL';
      }
    }

    // 8c) Gallery: all model photos (admin-ordered), first one is the model's "main" image
    const gallery = Array.isArray(model.ModelPhotos) ? model.ModelPhotos.slice(0, 10) : [];

    // 8d) Reviews: testimonials linked to this specific model, published in this language
    const reviews = await Testimonial.find({
      modelIds: model._id.toString(),
      [`translations.${modelLangKey}.status`]: 'published'
    }).lean();

    // 8e) WhatsApp number (env-configured), digits-only for the wa.me link
    const whatsappNumber = String(process.env.WHATSAPP_NUMBER || '').replace(/[^\d]/g, '').replace(/^00/, '');

    // 9) Render page
    return res.render('customer/Model-details', {
      pageTitle: metaTitle,
      metaTitle,
      metaDescription,
      keywordsCsv,
      keywordsArray,

      ModelName:
        currentLangData.ModelName || turkishLangData?.ModelName || 'No Name',
      ModelNameDesc:
        currentLangData.ModelNameDesc ||
        turkishLangData?.ModelNameDesc ||
        'No Description',
      ModelDesc:
        currentLangData.ModelDesc ||
        turkishLangData?.ModelDesc ||
        'No Details',

      specs: currentLangData.technicalSpecifications || [],
      downloads: currentLangData.downloads || [],

      modelPhotos: model.ModelPhotos,
      gallery,

      articleNumber: model.articleNumber || '',
      brand: model.brand || '',
      priceFormatted,
      includeTax: !!model.includeTax,
      reviews,
      whatsappNumber,

      lang: selectedLang,
      products: navProducts,
      productId: product._id,
      modelId: model._id,
      t,
      productName: productLangData?.ProductName || 'Unknown Product',
      productSlug,
      modelSlug
    });
  } catch (err) {
    console.error('getModelDetailsPage error:', err);
    return next(err); // let your 500 handler render the error page
  }
};






exports.getContactus = (req, res, next) => {
    const lang = req.params.lang?.toUpperCase() || req.query.lang?.toUpperCase() || 'TR';
    const CDN_BASE = 'https://topelit.com';
    const DEFAULT_OG = `${CDN_BASE}/assets/Imgs/SEO/contact-us.jpg`;

    const translations = {
        EN: {
            pageTitle: 'Contact Us - TopElit',
            metaDescription: 'Have a question or need help? Contact TopElit for fast support and expert assistance. We\'re here to help you.',
            ogTitle: 'Contact Us | TopElit',
            ogDescription: 'Need assistance with laboratory equipment or service inquiries? Contact TopElit Technologies today.',
            ogImage: DEFAULT_OG,
            sectionHeading: 'Contact Us',
            sectionSub: 'Have a question or need help? Reach out!',
            successMessage: '✅ Thank you! We have received your message.',
            errorMessage: '❌ Something went wrong. Please try again later.',
            labels: {
                first: 'First Name',
                last: 'Last Name',
                subject: 'Subject',
                email: 'Email',
                message: 'Write your message...',
                send: 'Send Message',
                contactInfo: 'Contact Information',
            }
        },
        TR: {
            pageTitle: 'Bize Ulaşın - TopElit',
            metaDescription: 'Sorularınız mı var veya yardıma mı ihtiyacınız var? Hızlı destek ve uzman yardımı için TopElit ile iletişime geçin.',
            ogTitle: 'İletişim | TopElit',
            ogDescription: 'Laboratuvar ekipmanları veya hizmet taleplerinizle ilgili yardıma mı ihtiyacınız var? Bugün TopElit Technologies ile iletişime geçin.',
            ogImage: DEFAULT_OG,
            sectionHeading: 'Bize Ulaşın',
            sectionSub: 'Sorularınız mı var veya yardıma mı ihtiyacınız var? Bizimle iletişime geçin!',
            successMessage: '✅ Teşekkürler! Mesajınızı aldık.',
            errorMessage: '❌ Bir şeyler ters gitti. Lütfen daha sonra tekrar deneyin.',
            labels: {
                first: 'Ad',
                last: 'Soyad',
                subject: 'Konu',
                email: 'E-posta',
                message: 'Mesajınızı yazın...',
                send: 'Mesajı Gönder',
                contactInfo: 'İletişim Bilgileri',
            }
        },
    };

    const t = translations[lang] || translations.TR;
    // ✅ compute noindex for “state” URLs like ?success=1 or ?error=1
    const noindex = !!(req.query && (req.query.success || req.query.error));

    // (optional) provide a canonical URL to keep logic out of the view
    const canonicalUrl = `${CDN_BASE}/${lang}/contactus`;
    // (optional) also send an X‑Robots‑Tag header for extra safety
    if (noindex) res.set('X-Robots-Tag', 'noindex, follow');

            res.render('customer/contact-us.ejs', {
                ...t,
                labels: t.labels,
                lang,
                req,
                categories: [],
                path: `/${lang}/contactus`,
                noindex,
                canonicalUrl,
                ogImage: t.ogImage
            });
    
};




exports.postContactUs = async (req, res) => {
    const lang = (req.body.lang || req.query.lang || 'TR').toUpperCase();

    try {
        // --- Optional reCAPTCHA (controlled by RECAPTCHA_ENABLED) ---
        const token = req.body['g-recaptcha-response'];
        if (RECAPTCHA_ENABLED) {
            if (!token) return res.redirect(`/${lang}/contactus?error=true`);
            const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
            const { data } = await axios.post(verifyUrl, null, {
                params: { secret: process.env.RECAPTCHA_SECRET_KEY, response: token },
                timeout: 5000 // 5-second cap — don't let Google hang the form
            });
            if (!data?.success || Number(data?.score) < 0.5) {
                console.error('❌ reCAPTCHA verification failed (contact):', data);
                return res.redirect(`/${lang}/contactus?error=true`);
            }
        } else {
            console.warn('⚠️ reCAPTCHA disabled via RECAPTCHA_ENABLED=false (test mode)');
        }

        // --- Extract fields ---
        const { firstName, lastName, subject, email, message } = req.body;

        // --- Meta ---
        const ipAddress = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip;
        const userAgent = req.get('User-Agent');
        const referrer  = req.get('Referer') || null;

        // --- Geo lookup ---
        const geo = geoip.lookup(ipAddress);
        const geoLocation = {
            country: geo?.country || null,
            region:  geo?.region  || null,
            city:    geo?.city    || null,
            isp:     geo?.org     || null
        };

        // --- Persist submission ---
        const doc = await new ContactUs({
            firstName, lastName, subject, email, message,
            lang, ipAddress, userAgent, referrer, geoLocation
        }).save();

        // Redirect the user immediately — they don't need to wait for email delivery.
        // Emails are sent asynchronously in the background after the response.
        res.redirect(`/${lang}/contactus?success=true`);

        // --- Build email payloads ---
        const ticketId = `CU-${doc._id.toString().slice(-6).toUpperCase()}`;
        const flags = {
            isEN: lang === 'EN',
            isTR: lang === 'TR'
        };
        const subjectMap = {
            EN: `[Contact] ${firstName} ${lastName} — ${subject} (${ticketId})`,
            TR: `[İletişim] ${firstName} ${lastName} — ${subject} (${ticketId})`,
        };
        const bodyText =
            `New Contact Us submission\n\nTicket: ${ticketId}\nName: ${firstName} ${lastName}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message || '-'}\n\nMeta:\n- Language: ${lang}\n- IP: ${ipAddress || '-'}\n- User-Agent: ${userAgent || '-'}\n\nAdmin Link: https://topelit.com/admin/contact-message/${doc._id}\n`;

        // --- Send both emails in parallel, non-blocking ---
        Promise.all([
            sendCustomerEmail({
                to: email,
                form: 'contactUs',
                data: {
                    ...flags,
                    year: new Date().getFullYear(),
                    brandName: 'TopElit',
                    supportEmail: 'info@topelit.com',
                    ticketId,
                    fullName: `${firstName} ${lastName}`,
                    contactSubject: subject,
                    userMessage: message || '',
                    helpCenterUrl: `https://topelit.com/${lang}/contactus`
                }
            }),
            notifyInternal({
                to: 'info@topelit.com',
                subject: subjectMap[lang] || subjectMap.TR,
                text: bodyText
            })
        ]).catch(err => console.error('❌ Contact Us email delivery failed:', err));
    } catch (err) {
        console.error('❌ Error in Contact Us submission:', err);
        const fallback = (req.body.lang || req.query.lang || 'TR').toUpperCase();
        return res.redirect(`/${fallback}/contactus?error=true`);
    }
};






// controllers/shop.js

exports.geTechnicalservice = async (req, res, next) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();

  
    const translations = {
        EN: {
            pageTitle: 'Technical Support - TopElit',
            metaDescription: 'Need technical support for your TopElit equipment? Fill out our Technical Support Form for quick and reliable assistance from our experts.',
            ogTitle: 'Technical Support | TopElit',
            dataLabel: 'I agree to the processing of my personal data in accordance with the',
            privacyPolicy: 'Privacy Policy',
            dataSuffix: 'for the purpose of handling my Warranty Registration request.',
            slideTitle: "Technical Support at Your Service.",
            slideSubtitle: "Quick and reliable solutions to your technical problems.",
            formTitle: "Technical Support Form",
            success: "✅ Your technical support request has been submitted successfully.",
            error: "❌ Something went wrong. Please try again.",
            userSectionTitle: "User Technical Support",
            aDEeeLabel: "I aDEee to the processing of my personal data in accordance with the Privacy Policy for the purpose of handling my technical support request.*",
            infoLabel: "Information info:",
            company: "Company",
            private: "Personal",
            salutationLabel: "Salutation:",
            mrs: "Mrs/Ms",
            mr: "Mr",
            firstName: "First Name",
            lastName: "Last Name",
            postalTown: "Postal/ ZIP code, Town",
            street: "Street",
            country: "Country",
            telephone: "Telephone",
            telefax: "Telefax",
            email: "Email",
            techSectionTitle: "Technical Question / Failure",
            failureDate: "Date of Failure",
            deviceCategory: "Device category*",
            deviceModel: "Device Model*",
            serialNo: "Serial No",
            note: "Note",
            notePlaceholder: "Write your Note...",
            sendBtn: "Send Message",
            selectOption: "Select"
        },
        TR: {
            pageTitle: 'Teknik Destek - TopElit',
            metaDescription: 'TopElit ekipmanınız için teknik desteğe mi ihtiyacınız var? Hızlı ve güvenilir yardım için Teknik Destek Formumuzu doldurun.',
            ogTitle: 'Teknik Destek | TopElit',
            dataLabel: 'Kişisel verilerimin işlenmesini kabul ediyorum',
            privacyPolicy: 'Gizlilik Politikası',
            dataSuffix: 'garanti kaydı talebimi yönetmek için.',
            slideTitle: "Teknik destek hizmetinizde.",
            slideSubtitle: "Teknik sorunlarınıza hızlı ve güvenilir çözümler.",
            formTitle: "Teknik Destek Formu",
            success: "✅ Teknik destek talebiniz başarıyla gönderildi.",
            error: "❌ Bir hata oluştu. Lütfen tekrar deneyin.",
            userSectionTitle: "Kullanıcı Teknik Desteği",
            infoLabel: "Bilgi Türü:",
            company: "Şirket",
            private: "Gerçek kişi",
            salutationLabel: "Selam:",
            mrs: "Bayan",
            mr: "Bay",
            firstName: "Ad",
            lastName: "Soyad",
            postalTown: "Posta kodu, şehir",
            street: "Sokak",
            country: "Ülke",
            telephone: "Telefon",
            telefax: "Faks",
            email: "E-posta",
            techSectionTitle: "Teknik Soru / Arıza",
            failureDate: "Arıza Tarihi",
            deviceCategory: "Cihaz Kategorisi*",
            deviceModel: "Cihaz Modeli*",
            serialNo: "Seri No",
            note: "Not",
            notePlaceholder: "Notunuzu yazın...",
            sendBtn: "Mesajı Gönder",
            selectOption: "Seç"
        },

    };

    const t = translations[lang] || translations.TR;

    // ✅ Load products for the dropdown
    const allProducts = await Product.find({ isDraft: { $ne: true } })
      .select('_id Language')
      .sort({ createdAt: 1 }) // oldest added first
      .lean();

    // (Optional) keep only products published in this language
    const products = allProducts.filter(p => {
      const block = p.Language?.[lang]?.[0] || p.Language?.TR?.[0];
      return block && block.publish === true;
    });

    res.render('customer/technical-service', {
      pageTitle:'Technical Service',
      path: `/technical-service/${lang}`,
      lang,
      t,
      translations: t,
      products,                 // ✅ now available in EJS
      req,
    recaptchaEnabled: RECAPTCHA_ENABLED, 
    });
  } catch (err) {
    console.error('Technical service page error:', err);
    next(err);
  }
};



// controllers/technicalService.js
const { sendCustomerEmail, notifyInternal, sendViaSendGrid } = require('../services/email');

// controllers/technicalService.js


exports.postTechnicalService = async (req, res) => {
  const lang = (req.body.lang || req.query.lang || 'TR').toUpperCase();
  const token = req.body['g-recaptcha-response'];

  try {
    // --- reCAPTCHA (same logic as Contact Us) -----------------------
    if (RECAPTCHA_ENABLED) {
      if (!token) {
        console.error('❌ Missing reCAPTCHA token (technical service)');
        return res.redirect(`/${lang}/technical-service?error=true`);
      }

      const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
      const { data } = await axios.post(verifyUrl, null, {
        params: {
          secret: process.env.RECAPTCHA_SECRET_KEY,
          response: token
        },
        timeout: 5000 // 5-second cap — don't let Google hang the form
      });

      if (!data?.success || Number(data?.score) < 0.5) {
        console.error('❌ reCAPTCHA verification failed (technical service):', data);
        return res.redirect(`/${lang}/technical-service?error=true`);
      }
    } else {
      console.warn('⚠️ reCAPTCHA disabled via RECAPTCHA_ENABLED=false (test mode)');
    }

    // --- Extract submitted fields ----------------------------------
    const {
      infoType, company, department, salutation, firstName, lastName,
      postalTown, street, country, telephone, telefax, email,
      failureDate, deviceCategory, deviceModel, serialNo, note,
      deviceCategoryName, deviceModelName
    } = req.body;

    // --- HARD validation for IDs before hitting Mongoose -----------
    if (
      !deviceCategory ||
      !mongoose.isValidObjectId(deviceCategory) ||
      !deviceModel ||
      deviceModel === 'undefined' ||
      !mongoose.isValidObjectId(deviceModel)
    ) {
      console.error('❌ Invalid deviceCategory/deviceModel in TechnicalService POST:', {
        deviceCategory,
        deviceModel
      });
      return res.redirect(`/${lang}/technical-service?error=true`);
    }

    // --- Resolve readable names from Product + embedded Model ------
    let productName = '';
    let modelName = '';

    try {
      const productDoc = await Product.findById(
        deviceCategory,
        { Language: 1, Models: 1 }
      ).lean();

      if (productDoc) {
        productName =
          productDoc?.Language?.[lang]?.[0]?.ProductName ??
          productDoc?.Language?.TR?.[0]?.ProductName ??
          '';

        const modelSub = productDoc?.Models?.find(
          (m) => String(m._id) === String(deviceModel)
        );

        if (modelSub) {
          modelName =
            modelSub?.Language?.[lang]?.[0]?.ModelName ??
            modelSub?.Language?.TR?.[0]?.ModelName ??
            '';
        }
      }
    } catch (e) {
      console.warn('⚠️ Product/Model name lookup failed:', e?.message || e);
    }

    // Fallbacks if lookup failed
    if (!productName) productName = deviceCategoryName || deviceCategory;
    if (!modelName) modelName = deviceModelName || deviceModel;

    // --- Meta info -------------------------------------------------
    const ipAddress = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip;
    const userAgent = req.get('User-Agent');

    // --- Persist submission ----------------------------------------
    const doc = await TechnicalService.create({
      infoType,
      company,
      department,
      salutation,
      firstName,
      lastName,
      postalTown,
      street,
      country,
      telephone,
      telefax,
      email,
      failureDate,
      deviceCategory,   // valid ObjectId
      deviceModel,      // valid ObjectId
      serialNo,
      note,
      lang,
      ipAddress,
      userAgent
    });

    const ticketId = `TS-${doc._id.toString().slice(-6).toUpperCase()}`;

    // Redirect the user immediately — they don't need to wait for email delivery.
    // Emails are sent asynchronously in the background after the response.
    res.redirect(`/${lang}/technical-service?success=true`);

    // --- Build email payloads ---
    const flags = {
      isEN: lang === 'EN',
            isTR: lang === 'TR'
    };
    const subjectMap = {
      EN: `[Tech Support] ${firstName} ${lastName} — ${productName}/${modelName} (${ticketId})`,
      TR: `[Teknik Destek] ${firstName} ${lastName} — ${productName}/${modelName} (${ticketId})`,
    };
    const bodyText =
`New Technical Support submission\n\nTicket: ${ticketId}\nName: ${firstName} ${lastName}\nEmail: ${email}\nType: ${infoType || '-'}\nCompany: ${company || '-'}\nDepartment: ${department || '-'}\n\nAddress:\n- ${street || '-'}\n- ${postalTown || '-'}\n- ${country || '-'}\n\nContact:\n- Telephone: ${telephone || '-'}\n- Telefax: ${telefax || '-'}\n\nDevice:\n- Category: ${productName || '-'}\n- Model: ${modelName || '-'}\n- Serial: ${serialNo || '-'}\n\nFailure Date: ${failureDate || '-'}\nQuestion/Note:\n${note || '-'}\n\nMeta:\n- Language: ${lang}\n- IP: ${ipAddress || '-'}\n- User-Agent: ${userAgent || '-'}\n\nAdmin Link: https://topelit.com/admin/technical-requests/${doc._id}\n`;

    // --- Send both emails in parallel, non-blocking ---
    Promise.all([
      sendCustomerEmail({
        to: email,
        form: 'technicalSupport',
        data: {
          ...flags,
          year: new Date().getFullYear(),
          brandName: 'TopElit',
          supportEmail: 'info@topelit.com',
          ticketId,
          deviceCategory: productName || '',
          deviceModel: modelName || '',
          serialNumber: serialNo || '',
          dateOfFailure: failureDate || '',
          technicalQuestion: note || '',
          helpCenterUrl: `https://topelit.com/${lang}/technical-service`
        }
      }),
      notifyInternal({
        to: 'info@topelit.com',
        subject: subjectMap[lang] || subjectMap.TR,
        text: bodyText
      })
    ]).catch(err => console.error('❌ Technical Service email delivery failed:', err));
  } catch (err) {
    console.error('❌ Error in TechnicalService submission:', err);
    const fallback = (req.body.lang || req.query.lang || 'TR').toUpperCase();
    return res.redirect(`/${fallback}/technical-service?error=true`);
  }
};



exports.getSupport = (req, res, next) => {
    const lang = req.params.lang?.toUpperCase() || 'TR';

    const t = {
        EN: {
            pageTitle: 'Professional Support When You Need It',
            heroDesc: 'Comprehensive services to design the perfect solution and ensure long-term operation.',
            contactUs: 'Contact Us',
            qualificationTitle: 'Qualification & Validation',
            qualificationDesc: `Qualification ensures that TopElit product quality is satisfied and that proper procedures are in place for maintenance and operation.
                                We support you to ensure that production and testing processes run smoothly, and product quality remains high.`,
            qualificationCTA: 'Contact us for your IQ/OQ qualification plans.',

            calibrationTitle: 'Calibration & Adjustment',
            calibrationDesc: `Calibration is essential to validate laboratory equipment. We identify and document deviations and readjust unit settings as needed.
                              All results are documented in a calibration certificate, ensuring quality tests and processes.`,
            calibrationBenefits: ['Factory-standard calibration.', 'Certified measuring devices.'],
            calibrationCTA: 'Contact us for more details on calibration.',

            maintenanceTitle: 'Maintenance & Technical Support',
            maintenanceDesc: `TopElit devices are built with quality and reliability, but regular maintenance is essential for long-term operation.
                              Authorized technicians provide all maintenance work quickly and competently.`,
            maintenanceBenefits: ['Expert technical support.', 'Fast response to all requests.'],
            maintenanceCTA: 'Request technical support now.',

            trainingTitle: 'Training Courses & Seminars',
            trainingDesc: `The TopElit training program provides essential knowledge for users, partners, and service teams.
                          Learn how to operate and maintain equipment efficiently, with access to the latest technical topics.`,
            trainingBenefits: ['Tailored training sessions.', 'Scheduled programs for partners and users.'],
            trainingCTA: 'Contact us for upcoming training sessions.',

            downloadTitle: 'Download Area',
            downloadDesc: 'Explore our premium-quality solutions and have all the key arguments, features, and specifications at your fingertips.',
            downloadExplore: 'Explore Downloads',
            downloadOptions: ['Brochures', 'Flyers', 'Installation packages.']
        },
        TR: {
            pageTitle: 'Profesyonel Destek İhtiyacınız Olduğunda',
            heroDesc: 'Mükemmel çözümü tasarlamak ve uzun vadeli operasyonu sağlamak için kapsamlı hizmetler.',
            contactUs: 'Bize Ulaşın',
            qualificationTitle: 'Kalifikasyon & Doğrulama',
            qualificationDesc: `Kalifikasyon, TopElit ürün kalitesinin karşılandığını ve bakım ve işletme için uygun prosedürlerin uygulandığını garanti eder.`,
            qualificationCTA: 'IQ/OQ kalifikasyon planlarınız için bizimle iletişime geçin.',
            calibrationTitle: 'Kalibrasyon & Ayar',
            calibrationDesc: `Kalibrasyon, laboratuvar ekipmanlarını doğrulamak için esastır. Sapmaları tanımlar ve belgeler, gerektiğinde ünite ayarlarını yeniden ayarlar.`,
            calibrationBenefits: ['Fabrika standart kalibrasyonu.', 'Sertifikalı ölçüm cihazları.'],
            calibrationCTA: 'Kalibrasyon hakkında daha fazla bilgi için bizimle iletişime geçin.',
            maintenanceTitle: 'Bakım & Teknik Destek',
            maintenanceDesc: `TopElit cihazları kalite ve güvenilirlik ile üretilmiştir, ancak uzun vadeli operasyon için düzenli bakım esastır.`,
            maintenanceBenefits: ['Uzman teknik destek.', 'Tüm taleplere hızlı yanıt.'],
            maintenanceCTA: 'Şimdi teknik destek talep edin.',
            trainingTitle: 'Eğitim Kursları & Seminerler',
            trainingDesc: `TopElit eğitim programı, kullanıcılar, ortaklar ve servis ekipleri için temel bilgiler sağlar.`,
            trainingBenefits: ['Özel eğitim oturumları.', 'Ortaklar ve kullanıcılar için planlanmış programlar.'],
            trainingCTA: 'Yaklaşan eğitim oturumları için bizimle iletişime geçin.',
            downloadTitle: 'İndirme Alanı',
            downloadDesc: 'Premium kaliteli çözümlerimizi keşfedin ve tüm önemli argümanlara, özelliklere ve teknik özelliklere parmaklarınızın ucunda sahip olun.',
            downloadExplore: 'İndirmeleri Keşfedin',
            downloadOptions: ['Broşürler', 'El ilanları', 'Kurulum paketleri.']
        },

    };

    const content = t[lang] || t.TR;

   
            res.render('customer/Support', {
                pageTitle: 'Support',
                path: '/support',
                lang,
                content
            });
    
};





exports.getArticles = async (req, res) => {
    const lang    = (req.params.lang || 'TR').toUpperCase();
    const langKey = lang.toLowerCase();

    const seoTranslations = {
        EN: { pageTitle: 'Articles - TopElit', metaDescription: 'Explore insights, innovations, and expert knowledge in lab technology through TopElit\'s latest articles.' },
        TR: { pageTitle: 'Makaleler - TopElit', metaDescription: 'TopElit\'ın en son makaleleri aracılığıyla laboratuvar teknolojisindeki içgörüler, yenilikler ve uzman bilgilerini keşfedin.' },
    };
    const t = seoTranslations[lang] || seoTranslations['TR'];

    try {
        const raw = await Article.find({ [`translations.${langKey}.status`]: 'published' })
            .sort({ createdAt: -1 });

        const articles = raw.map(a => {
            const tr = a.translations[langKey];
            return {
                _id: a._id,
                thumbnail: a.thumbnail,
                author: a.author,
                category: a.category,
                slug: tr.slug,
                title: tr.title,
                summary: tr.summary,
                body: tr.body,
                tags: tr.tags,
                createdAt: a.createdAt,
                updatedAt: a.updatedAt
            };
        });

        res.render('customer/Articles', {
            articles,
            lang,
            pageTitle: t.pageTitle,
            metaDescription: t.metaDescription
        });
    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
};


exports.getArticleDetails = async (req, res) => {
    const { slug }  = req.params;
    const lang      = (req.params.lang || 'TR').toUpperCase();
    const langKey   = lang.toLowerCase();

    try {
        const raw = await Article.findOne({ [`translations.${langKey}.slug`]: slug });
        if (!raw) return res.redirect('/');

        const tr = raw.translations[langKey];

        // Compute reading stats from plain-text body
        const plainBody = (tr.body || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
        const wordCount = plainBody.split(/\s+/).filter(Boolean).length;
        const readingTimeMin = Math.max(1, Math.round(wordCount / 220));

        const article = {
            _id:            raw._id,
            thumbnail:      raw.thumbnail,
            author:         raw.author,
            category:       raw.category,
            slug:           tr.slug,
            title:          tr.title,
            summary:        tr.summary,
            body:           tr.body,
            tags:           tr.tags,
            publishedAt:    tr.publishedAt || raw.createdAt,
            createdAt:      raw.createdAt,
            updatedAt:      raw.updatedAt,
            wordCount,
            readingTimeMin,
            plainBody:      plainBody.slice(0, 5000)
        };

        const recentRaw = await Article.find({
            _id: { $ne: raw._id },
            [`translations.${langKey}.status`]: 'published'
        }).sort({ createdAt: -1 }).limit(4);

        const recentArticles = recentRaw.map(a => ({
            _id:       a._id,
            thumbnail: a.thumbnail,
            title:     a.translations[langKey].title,
            slug:      a.translations[langKey].slug
        }));

        // Build per-language slug map so the navbar switcher can link to the right slug
        const langSlugs = {};
        const LANGS = ['en', 'tr'];
        for (const l of LANGS) {
            const t = raw.translations[l];
            if (t && t.status === 'published' && t.slug) {
                langSlugs[l.toUpperCase()] = t.slug;
            }
        }

        res.render('customer/article-details', { article, recentArticles, lang, langSlugs, nonce: res.locals.nonce });
    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
};

exports.getDownloads = async (req, res, next) => {
  const rawLang = req.params.lang || 'TR';
  const lang = rawLang.toUpperCase();
    const translations = {
        EN: {
            pageTitle: 'Downloads',
            heroTitle: 'Downloads',
            heroIntro: 'Find catalogs, manuals, certificates, and technical documents for TopElit Products.',
            noProducts: 'No Products Available',
            noCategories: 'No Categories Available',
            allLabel: 'All',
        },
        TR: {
            pageTitle: 'İndirilenler',
            heroTitle: 'İndirilenler',
            heroIntro: 'TopElit Ürünleri için kataloglar, kılavuzlar, sertifikalar ve teknik belgeler bulun.',
            noProducts: 'Mevcut Ürün Yok',
            noCategories: 'Mevcut Kategori Yok',
            allLabel: 'Tümü',
        },
    };
  const t = translations[lang] || translations.TR;

  try {
    // Build projection for Product to avoid loading entire docs
    const productProjection = {
      [`Language.${lang}.ProductName`]: 1,
      'Language.TR.ProductName': 1,
      [`Models.Language.${lang}.downloads`]: 1,
      [`Models.Language.${lang}.ModelName`]: 1,
      'Models.Language.TR.downloads': 1,
      'Models.Language.TR.ModelName': 1
    };

    const [products, catalogCategories] = await Promise.all([
      Product.find({ isDraft: false }).select(productProjection).sort({ createdAt: 1 }).lean(),
      CatalogCategory.find({})
        .select('categoryKey categoryName files')
        .lean()
    ]);

    const downloads = [];
    const productNamesSet = new Set();
    const catalogCategoryNamesSet = new Set();

    // ✅ Model-based downloads – now using lean + minimal fields
    for (const product of products) {
      const productLang =
        product.Language?.[lang]?.[0] ||
        product.Language?.TR?.[0];
      if (!productLang) continue;

      const productName = productLang.ProductName || 'Unnamed Product';
      productNamesSet.add(productName);

      if (!Array.isArray(product.Models)) continue;

      for (const model of product.Models) {
        const modelLang =
          model.Language?.[lang]?.[0] ||
          model.Language?.TR?.[0];

        if (!modelLang || !Array.isArray(modelLang.downloads)) continue;

        for (const file of modelLang.downloads) {
          if (!file.filePath) continue;

          downloads.push({
            fileName: file.fileName,
            filePath: file.filePath,
            fileSize: file.fileSize,
            fileCategory: (file.fileCategory || 'general')
              .toLowerCase()
              .replace(/\s+/g, '-'),
            fileProductCategory: (file.fileProductCategory || productName)
              .toLowerCase()
              .replace(/\s+/g, '-'),
            productName,
            modelName: modelLang.ModelName || 'Unnamed Model',
            lang,
            type: 'model'
          });
        }
      }
    }

    // ✅ CatalogCategory files
    for (const category of catalogCategories) {
      if (!Array.isArray(category.files)) continue;

      for (const file of category.files) {
        if (file.language?.toUpperCase() !== lang) continue;
        if (!file.filePath) continue;

        const catSlug = category.categoryKey
          .toLowerCase()
          .replace(/\s+/g, '-');

        const catNameSlug = category.categoryName
          .toLowerCase()
          .replace(/\s+/g, '-');

        downloads.push({
          fileName: file.fileName,
          filePath: file.filePath,
          fileSize: file.fileSize,
          fileCategory: catSlug,
          fileProductCategory: catNameSlug,
          productName: category.categoryName,
          modelName: '-',
          lang,
          type: 'catalog'
        });

        catalogCategoryNamesSet.add(catNameSlug);
      }
    }

    const productNames = Array.from(productNamesSet);
    const catalogCategoryNames = Array.from(catalogCategoryNamesSet);

    res.render('customer/Downloads', {
      pageTitle: t.pageTitle,
      path: '/Downloads',
      downloads,
      productNames: productNames.length ? productNames : [t.noProducts],
      catalogCategoryNames: catalogCategoryNames.length ? catalogCategoryNames : [t.noCategories],
      lang,
      translations: {
        ...t,
        // ensure these exist for EJS SEO usage
        metaDescription:
          t.metaDescription ||
          'Find TopElit product catalogs, manuals, certificates and technical documents.',
        ogDescription:
          t.ogDescription ||
          'Explore technical documentation, catalogs, and certificates for TopElit products.'
      }
      // ❌ we no longer send full products array – not needed for this page
    });

  } catch (err) {
    console.error('Error loading downloads:', err);
    return res.status(500).render('500', { errorMessage: err.message });
  }
};






exports.getWarrantyRegistration = async (req, res) => {
  const supportedLangs = allanguages;
  const rawLang = req.params.lang?.toUpperCase() || 'TR';
  const lang = supportedLangs.includes(rawLang) ? rawLang : 'TR';

  const t = {
        EN: {
            pageTitle: 'Warranty Registration',
            metaDescription: 'Register your TopElit product warranty for quick technical support and secure service.',
            ogTitle: 'Warranty Registration | TopElit',
            ogDescription: 'Fill out the warranty registration form to activate support and service for your TopElit product.',
            heroTitle: 'Warranty Registration',
            heroDesc: 'Quick and reliable solutions to your technical problems.',
            formTitle: 'Warranty Registration Form',
            dataLabel: 'I agree to the processing of my personal data in accordance with the',
            privacyPolicy: 'Privacy Policy',
            dataSuffix: 'for the purpose of handling my Warranty Registration request.',
            name: 'Name*',
            namePlaceholder: 'Name',
            datePurchased: 'Date Purchased*',
            email: 'Email*',
            techHeader: 'Technical Question / Failure',
            deviceCategory: 'Device Category*',
            deviceModel: 'Device Model*',
            serialNo: 'Serial No*',
            message: 'Message',
            messagePlaceholder: 'Write your message...',
            select: 'Select',
            submit: 'Send Message',
            successMessage: '✅ Your warranty has been successfully registered.',
            errorMessage: '❌ Something went wrong. Please try again later.'
        },
        TR: {
            pageTitle: 'Garanti Kaydı',
            metaDescription: 'TopElit ürün garanti kaydınızı yapın; hızlı teknik destek ve güvenli servis.',
            ogTitle: 'Garanti Kaydı | TopElit',
            ogDescription: 'TopElit ürününüz için garanti kaydı formunu doldurun.',
            heroTitle: 'Garanti Kaydı',
            heroDesc: 'Teknik sorunlarınıza hızlı ve güvenilir çözümler.',
            formTitle: 'Garanti Kayıt Formu',
            dataLabel: 'Kişisel verilerimin işlenmesini kabul ediyorum',
            privacyPolicy: 'Gizlilik Politikası',
            dataSuffix: 'garanti kaydı talebimin işlenmesi amacıyla.',
            name: 'Ad Soyad*',
            namePlaceholder: 'Ad Soyad',
            datePurchased: 'Satın Alma Tarihi*',
            email: 'E-posta*',
            techHeader: 'Teknik Soru / Arıza',
            deviceCategory: 'Cihaz Kategorisi*',
            deviceModel: 'Cihaz Modeli*',
            serialNo: 'Seri No*',
            message: 'Mesaj',
            messagePlaceholder: 'Mesajınızı yazın...',
            select: 'Seç',
            submit: 'Mesajı Gönder',
            successMessage: '✅ Garanti kaydınız başarıyla oluşturuldu.',
            errorMessage: '❌ Bir hata oluştu. Lütfen daha sonra tekrar deneyin.'
        },
    };

  const translations = t[lang] || t.TR;

  try {
    const products = await Product.find({ isDraft: false })
      .select('Language')       // we only need names
      .sort({ createdAt: 1 })   // oldest added first
      .lean();                  // faster, no Mongoose docs

    res.render('customer/WarrantyRegistration', {
      pageTitle: translations.pageTitle,
      path: `/WarrantyRegistration/${lang}`,
      lang,
      products,
      t: translations,
      translations,
      req,
      recaptchaEnabled: RECAPTCHA_ENABLED, // same pattern as technical service
    });
  } catch (err) {
    console.error('❌ getWarrantyRegistration error:', err);
    res.redirect('/');
  }
};

exports.postWarrantyRegistration = async (req, res) => {
    const lang = (req.body.lang || req.query.lang || 'TR').toUpperCase();
    const token = req.body['g-recaptcha-response'];

    try {
        // (Optional) reCAPTCHA – only if enabled and token present
        if (RECAPTCHA_ENABLED && token) {
            const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
            const { data } = await axios.post(verifyUrl, null, {
                params: { secret: process.env.RECAPTCHA_SECRET_KEY, response: token },
                timeout: 5000 // 5-second cap — don't let Google hang the form
            });
            if (!data?.success || Number(data?.score) < 0.5) {
                console.error('❌ reCAPTCHA verification failed (warranty):', data);
                return res.redirect(`/${lang}/WarrantyRegistration?error=true`);
            }
        } else if (RECAPTCHA_ENABLED && !token) {
            // if you want to enforce it strictly, redirect; otherwise allow during tests
            console.warn('⚠️ reCAPTCHA enabled but no token on Warranty form');
            return res.redirect(`/${lang}/WarrantyRegistration?error=true`);
        }

        // Extract fields
        const {
            name, email, datePurchased,
            deviceCategory, deviceModel, serialNo, message
        } = req.body;

        // Resolve human-friendly names from DB (Product + embedded Model)
        let productName = '';
        let modelName = '';
        try {
            const productDoc = await Product.findById(
                deviceCategory,
                { Language: 1, Models: 1 }
            ).lean();

            if (productDoc) {
                productName =
                    productDoc?.Language?.[lang]?.[0]?.ProductName ??
                    productDoc?.Language?.TR?.[0]?.ProductName ?? '';

                const modelSub = productDoc?.Models?.find(m => String(m._id) === String(deviceModel));
                if (modelSub) {
                    modelName =
                        modelSub?.Language?.[lang]?.[0]?.ModelName ??
                        modelSub?.Language?.TR?.[0]?.ModelName ?? '';
                }
            }
        } catch (e) {
            console.warn('⚠️ Product/Model name lookup (warranty) failed:', e?.message || e);
        }
        if (!productName) productName = deviceCategory; // fallback to ID
        if (!modelName) modelName = deviceModel;    // fallback to ID

        // Meta
        const ipAddress = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip;
        const userAgent = req.get('User-Agent');

        // Save to DB (store IDs; optionally store resolved names)
        const doc = await new WarrantyRegistration({
            name, email, datePurchased,
            deviceCategory, deviceModel, serialNo,
            message, lang,
            ipAddress, userAgent
            // productNameResolved: productName,
            // modelNameResolved: modelName
        }).save();

        const ticketId = `WR-${doc._id.toString().slice(-6).toUpperCase()}`;

        // Redirect the user immediately — they don't need to wait for email delivery.
        // Emails are sent asynchronously in the background after the response.
        res.redirect(`/${lang}/WarrantyRegistration?success=true`);

        // --- Build email payloads ---
        const flags = { isEN: lang === 'EN',
            isTR: lang === 'TR' };
        const subjectMap = {
            EN: `[Warranty] ${name} — ${productName}/${modelName} (${ticketId})`,
            TR: `[Garanti] ${name} — ${productName}/${modelName} (${ticketId})`,
        };
        const bodyText =
            `New Warranty Registration\n\nTicket: ${ticketId}\nName: ${name}\nEmail: ${email}\n\nDevice:\n- Category: ${productName}\n- Model: ${modelName}\n- Serial: ${serialNo || '-'}\n\nDate Purchased: ${datePurchased || '-'}\n\nMessage:\n${message || '-'}\n\nMeta:\n- Language: ${lang}\n- IP: ${ipAddress || '-'}\n- User-Agent: ${userAgent || '-'}\n\nAdmin Link: https://topelit.com/admin/warranty-registrations/${doc._id}\n`;

        // --- Send both emails in parallel, non-blocking ---
        Promise.all([
            sendCustomerEmail({
                to: email,
                form: 'warrantyRegistration',
                data: {
                    ...flags,
                    year: new Date().getFullYear(),
                    brandName: 'TopElit',
                    brandLogoUrl: 'https://cdn.draglab.com/brand/draglab-logo-100.png',
                    supportEmail: 'info@topelit.com',
                    ticketId,
                    deviceCategory: productName,
                    deviceModel: modelName,
                    serialNumber: serialNo || '',
                    datePurchased: datePurchased || '',
                    userMessage: message || '',
                    helpCenterUrl: `https://topelit.com/${lang}/WarrantyRegistration`
                }
            }),
            notifyInternal({ to: 'info@topelit.com', subject: subjectMap[lang] || subjectMap.TR, text: bodyText })
        ]).catch(err => console.error('❌ Warranty Registration email delivery failed:', err));
    } catch (err) {
        console.error('❌ Error in WarrantyRegistration submission:', err);
        return res.redirect(`/${lang}/WarrantyRegistration?error=true`);
    }
};








exports.getIndustryPage = async (req, res, next) => {
    try {
        const supportedLangs = allanguages;
        const rawLang = req.params.lang?.toUpperCase() || 'TR';
        const lang = supportedLangs.includes(rawLang) ? rawLang : 'TR';


        const industries = await Industry.find({ isDraft: false });

        // Extract title and introImage per industry
        const industryCards = industries.map(industry => {
            const langData = industry.Language?.[lang]?.[0];
            const sharedImages = industry.sharedImages || {};
            return {
                slug: industry.slug,
                title: langData?.slideTitle || '',
                introImage: sharedImages.introImage || ''
            };
        });

        res.render('customer/industry', {
            lang,
            pageTitle: {
                EN: 'Industry Solutions',
                TR: 'Endüstri Çözümleri',
            }[lang],
            metaDescription: {
                EN: "Read TopElit's Industry Solutions and learn how we can help your business.",
                TR: "TopElit'ın Endüstri Çözümleri'ni okuyun ve işinize nasıl yardımcı olabileceğimizi öğrenin.",
            }[lang],
            industryCards
        });

    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
};


exports.getIndustryDetails = async (req, res) => {
  const lang = (req.params.lang || req.query.lang || 'TR').toUpperCase();
  const slug = req.params.slug;

  try {
    // 1) Get industry (lean for speed)
    const industry = await Industry.findOne({ slug }).lean();
    if (!industry) {
      return res.status(404).render('404', {
        pageTitle: 'Not Found',
        path: '/industry',
      });
    }

    // 2) Language data (fallback TR)
    const langData =
      (industry.Language && industry.Language[lang] && industry.Language[lang][0]) ||
      (industry.Language && industry.Language.TR && industry.Language.TR[0]) ||
      {};

    const translation = {
      slideTitle: langData.slideTitle || 'Industry',
      subtitle: langData.slideSubTitle || '',
      description: langData.slideDesc || '',
      introTitle: langData.introTitle || '',
      introDesc: langData.introDesc || '',
      features: (langData.features || []).map(f => ({
        featureTitle: f.FeatureName,
        featureDesc: f.FeatureDesc,
        featureImage: f.FeatureImage,
      })),
    };

    // 3) Frequently used products entries (fallback to TR if current lang empty)
    const frequentlyUsedLang =
      (industry.frequentlyUsedProducts && industry.frequentlyUsedProducts[lang]) ||
      (industry.frequentlyUsedProducts && industry.frequentlyUsedProducts.TR) ||
      [];

    const productIds = frequentlyUsedLang
      .map(item => item.productId)
      .filter(Boolean);

    // If no products configured, render quick
    if (!productIds.length) {
      return res.render('customer/industry-details', {
        pageTitle: translation.slideTitle || 'Industry',
        metaDescription: translation.description || '',
        industry: {
          slug: industry.slug,
          sharedSlideImage: industry.sharedImages?.slideImage || null,
          sharedIntroImage: industry.sharedImages?.introImage || null,
        },
        translation,
        lang,
        products: [],
        usedProducts: frequentlyUsedLang,
        structuredProducts: [], // for JSON-LD
      });
    }

    // 4) Fetch only needed products, only needed fields
    const products = await Product.find({
      _id: { $in: productIds },
      isDraft: false,
    })
      .select('slug ProductThumbnail Language') // keep only what you use
      .lean();

    // 5) Attach descriptions and prepare a simple array for EJS & JSON-LD
    const usedMap = {};
    frequentlyUsedLang.forEach(entry => {
      if (entry && entry.productId) {
        usedMap[String(entry.productId)] = entry;
      }
    });

    const featuredProducts = products
      .map(p => {
        const match = usedMap[String(p._id)];
        if (!match) return null;

        const langBlock =
          (p.Language && p.Language[lang] && p.Language[lang][0]) ||
          (p.Language && p.Language.TR && p.Language.TR[0]) ||
          {};

        return {
          _id: p._id,
          slug: p.slug,
          thumbnail: p.ProductThumbnail || null,
          name: langBlock.ProductName || p.slug || 'Product',
          desc: (match.text || langBlock.ProductDesc || '').toString(),
        };
      })
      .filter(Boolean);

    // 6) Prepare a JSON-LD-ready array (very small) – no heavy logic in EJS
    const structuredProducts = featuredProducts.map(p => ({
      name: p.name,
      slug: p.slug,
      thumbnail: p.thumbnail,
      desc: p.desc,
    }));

    // 7) Render
    res.render('customer/industry-details', {
      pageTitle: translation.slideTitle || 'Industry',
      metaDescription: translation.description || '',
      industry: {
        slug: industry.slug,
        sharedSlideImage: industry.sharedImages?.slideImage || null,
        sharedIntroImage: industry.sharedImages?.introImage || null,
      },
      translation,
      lang,
      products: featuredProducts,      // already filtered + with description
      usedProducts: frequentlyUsedLang,
      structuredProducts,              // small array for JSON-LD
    });
  } catch (err) {
    console.error('❌ Error loading Industry Details:', err);
    res.status(500).render('500', {
      pageTitle: 'Server Error',
      path: '/industry',
      isAuthenticated: req.session?.isLoggedIn || false,
    });
  }
};


// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 1: REQUEST A QUOTE
// ═══════════════════════════════════════════════════════════════════════════════

exports.getRequestQuote = async (req, res) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();

    const t = {
      EN: {
        pageTitle: 'Request a Quote – TopElit Laboratory Equipment',
        metaDescription: 'Request a custom quote for TopElit laboratory equipment. Fast response from our sales team.',
        ogTitle: 'Request a Quote | TopElit',
        ogDescription: 'Get a tailored quote for incubators, ovens, water stills and more.',
        ogImage: 'https://topelit.com/assets/Imgs/Icons/products/quote-BC.png',
        heroTitle: 'Request a Quote for Laboratory Equipment',
        heroSub: 'Professional lab equipment solutions tailored to your requirements',
        trustISO: 'ISO 9001 Certified',
        trustCE: 'CE Compliance',
        trustGlobal: 'Global Distribution',
        trustWarranty: '2-Year Warranty',
        sectionProduct: 'Product Information',
        sectionCustomer: 'Your Information',
        sectionDetails: 'Request Details',
        labelCategory: 'Product Category',
        labelModel: 'Product Model / Reference',
        labelQuantity: 'Quantity',
        labelCompany: 'Company Name',
        labelCountry: 'Country',
        labelIndustry: 'Industry',
        labelContact: 'Contact Name',
        labelEmail: 'Email Address',
        labelPhone: 'Phone Number',
        labelMessage: 'Additional Requirements',
        labelDeadline: 'Delivery Deadline',
        labelFile: 'Attach Specification File (optional)',
        btnSubmit: 'Request Quote',
        successMsg: 'Thank you! Your quote request has been received. We will respond within 1 business day.',
        required: 'Required fields are marked with *',
        categories: ['Incubators', 'Ovens & Furnaces', 'Water Stills & Baths', 'Centrifuges', 'Autoclaves', 'Other']
      },
      TR: {
        pageTitle: 'Fiyat Teklifi İste – TopElit Laboratuvar Ekipmanları',
        metaDescription: 'TopElit laboratuvar ekipmanları için özel fiyat teklifi alın.',
        ogTitle: 'Fiyat Teklifi İste | TopElit',
        ogDescription: 'İnkübatörler, fırınlar ve daha fazlası için özelleştirilmiş teklif alın.',
        ogImage: 'https://topelit.com/assets/Imgs/Icons/products/quote-BC.png',
        heroTitle: 'Laboratuvar Ekipmanı Fiyat Teklifi İste',
        heroSub: 'Gereksinimlerinize göre profesyonel laboratuvar çözümleri',
        trustISO: 'ISO 9001 Sertifikalı', trustCE: 'CE Uyumluluğu', trustGlobal: 'Global Dağıtım', trustWarranty: '2 Yıl Garanti',
        sectionProduct: 'Ürün Bilgisi', sectionCustomer: 'Bilgileriniz', sectionDetails: 'Talep Detayları',
        labelCategory: 'Ürün Kategorisi', labelModel: 'Ürün Modeli', labelQuantity: 'Miktar',
        labelCompany: 'Şirket Adı', labelCountry: 'Ülke', labelIndustry: 'Sektör',
        labelContact: 'İletişim Kişisi', labelEmail: 'E-posta Adresi', labelPhone: 'Telefon',
        labelMessage: 'Ek Gereksinimler', labelDeadline: 'Teslimat Tarihi', labelFile: 'Spesifikasyon Dosyası Ekle (isteğe bağlı)',
        btnSubmit: 'Teklif İste',
        successMsg: 'Teşekkürler! Teklif talebiniz alındı. 1 iş günü içinde yanıt vereceğiz.',
        required: 'Zorunlu alanlar * ile işaretlenmiştir',
        categories: ['İnkübatörler', 'Fırınlar', 'Su Damıtıcılar ve Banyolar', 'Santrifüjler', 'Otoklavlar', 'Diğer']
      },
    };

    const tr = t[lang] || t.TR;

    // Fetch all published products with their embedded models
    const rawProducts = await Product.find({ isDraft: false })
      .select('Language slug Models ProductThumbnail')
      .sort({ createdAt: 1 }) // oldest added first
      .lean();

    const productsData = rawProducts.map(p => {
      const productName = p.Language?.[lang]?.[0]?.ProductName
        || p.Language?.TR?.[0]?.ProductName
        || '';
      if (!productName) return null;
      const models = (p.Models || []).map(m => ({
        slug: m.slug || String(m._id),
        name: m.Language?.[lang]?.[0]?.ModelName || m.Language?.TR?.[0]?.ModelName || '',
        capacity: m.modelcapacity || ''
      })).filter(m => m.name);
      const rawThumb = p.ProductThumbnail || '';
      let thumbnail = rawThumb;
      if (rawThumb && rawThumb.includes('cloudinary.com') && rawThumb.includes('/upload/')) {
        thumbnail = rawThumb.replace('/upload/', '/upload/w_300,h_220,c_pad,b_white,q_auto,f_auto/');
      }
      return {
        slug: p.slug || String(p._id),
        name: productName,
        thumbnail,
        models
      };
    }).filter(Boolean);

    res.render('customer/request-a-quote', {
      lang,
      ...tr,
      path: `/${lang}/request-a-quote`,
      success: req.query.success === '1',
      error: req.query.error || null,
      productsData,
      recaptchaEnabled: RECAPTCHA_ENABLED
    });
  } catch (err) {
    console.error('getRequestQuote error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};

exports.postRequestQuote = async (req, res) => {
  try {
    const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.connection.remoteAddress;
    const {
      companyName, country, industry, contactName, email, phone,
      message, deliveryDeadline, lang
    } = req.body;

    // bodyParser extended:true (qs) strips [] suffix → req.body.selectedModels
    const selectedProducts = [].concat(req.body.selectedProducts || req.body['selectedProducts[]'] || []);
    const selectedModels   = [].concat(req.body.selectedModels   || req.body['selectedModels[]']   || []);
    const selectedModelQtys = [].concat(req.body.selectedModelQtys || []);
    const modelQtyLines = selectedModels.map((m, i) => {
      const qty = parseInt(selectedModelQtys[i], 10);
      return `${m} × ${(qty > 0 ? qty : 1)}`;
    });

    if (!companyName || !country || !email) {
      return res.redirect(`/${lang || 'TR'}/request-a-quote?error=1`);
    }

    // --- reCAPTCHA verification ---
    const recaptchaToken = req.body['g-recaptcha-response'];
    if (RECAPTCHA_ENABLED) {
      if (!recaptchaToken) {
        console.error('❌ Missing reCAPTCHA token (quote request)');
        return res.redirect(`/${lang || 'TR'}/request-a-quote?error=1`);
      }
      const { data: rcData } = await axios.post('https://www.google.com/recaptcha/api/siteverify', null, {
        params: { secret: process.env.RECAPTCHA_SECRET_KEY, response: recaptchaToken },
        timeout: 5000
      });
      if (!rcData?.success || Number(rcData?.score) < 0.5) {
        console.error('❌ reCAPTCHA failed (quote request):', rcData);
        return res.redirect(`/${lang || 'TR'}/request-a-quote?error=1`);
      }
    }

    // Upload attachment to Cloudinary if provided
    let fileAttachmentUrl = '';
    if (req.file && req.file.buffer) {
      try {
        const ext = path.extname(req.file.originalname).toLowerCase();
        const isImage = ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
        // Include extension in public_id so Cloudinary URL preserves the format
        const publicId = `quote-attachment-${Date.now()}${ext}`;
        fileAttachmentUrl = await new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            {
              folder: 'draglab/quotes',
              resource_type: isImage ? 'image' : 'raw',
              public_id: publicId,
              use_filename: false,
            },
            (err, result) => { if (err) reject(err); else resolve(result.secure_url); }
          ).end(req.file.buffer);
        });
      } catch (uploadErr) {
        console.error('Quote attachment upload error:', uploadErr);
      }
    }

    const quote = new Quote({
      companyName, country, industry, contactName, email, phone,
      productCategory:  selectedProducts.join(', '),
      productModel:     modelQtyLines.join('\n'),
      quantity:         null,
      message,
      fileAttachment:   fileAttachmentUrl || undefined,
      deliveryDeadline: deliveryDeadline || null,
      lang: (lang || 'TR').toUpperCase(),
      ipAddress: ip
    });
    await quote.save();

    const modelsHtml = modelQtyLines.length
      ? modelQtyLines.map(l => `<li>${l}</li>`).join('') : '—';
    const attachHtml = fileAttachmentUrl
      ? `<p><strong>Attachment:</strong> <a href="${fileAttachmentUrl}">${req.file.originalname}</a></p>` : '';

    res.redirect(`/${(lang || 'TR').toUpperCase()}/request-a-quote?success=1`);

    // Send emails async after redirect
    const quoteTicketId = `QR-${quote._id.toString().slice(-6).toUpperCase()}`;
    const customerText = [
      `Quote Request Received — ${quoteTicketId}`,
      ``,
      `Dear ${contactName || companyName},`,
      `Thank you for your quote request. We have received your submission and our sales team will get back to you as soon as possible.`,
      ``,
      `Reference: ${quoteTicketId}`,
      `Company:   ${companyName}`,
      `Country:   ${country}`,
      industry ? `Industry:  ${industry}` : null,
      modelQtyLines.length ? `Products & Quantities:\n  ${modelQtyLines.join('\n  ')}` : null,
      deliveryDeadline ? `Deadline:  ${deliveryDeadline}` : null,
      ``,
      `If you have any questions, contact us at info@topelit.com`,
      ``,
      `TopElit Technologies · topelit.com`
    ].filter(l => l !== null).join('\n');

    Promise.all([
      // Confirmation to customer — use sendViaSendGrid so it always goes via SendGrid (bypasses SMTP)
      sendViaSendGrid({
        to: email,
        subject: `Your Quote Request Has Been Received – TopElit (${quoteTicketId})`,
        text: customerText,
        html: `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#1a1a2e;max-width:600px;margin:0 auto;padding:20px">
          <div style="background:#293C95;padding:24px 28px;border-radius:8px 8px 0 0">
            <h1 style="color:#fff;margin:0;font-size:22px">TopElit Technologies</h1>
            <p style="color:rgba(255,255,255,0.75);margin:4px 0 0;font-size:13px">topelit.com</p>
          </div>
          <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 8px 8px;padding:28px">
            <h2 style="color:#293C95;margin-top:0">Quote Request Received</h2>
            <p>Dear <strong>${contactName || companyName}</strong>,</p>
            <p>Thank you for your quote request. We have received your submission and our sales team will get back to you as soon as possible.</p>
            <table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:14px">
              <tr style="background:#EEF1FB"><td style="padding:8px 12px;font-weight:bold;color:#293C95;width:40%">Reference</td><td style="padding:8px 12px">${quoteTicketId}</td></tr>
              <tr><td style="padding:8px 12px;font-weight:bold;color:#293C95">Company</td><td style="padding:8px 12px">${companyName}</td></tr>
              <tr style="background:#EEF1FB"><td style="padding:8px 12px;font-weight:bold;color:#293C95">Country</td><td style="padding:8px 12px">${country}</td></tr>
              ${industry ? `<tr><td style="padding:8px 12px;font-weight:bold;color:#293C95">Industry</td><td style="padding:8px 12px">${industry}</td></tr>` : ''}
              ${modelQtyLines.length ? `<tr style="background:#EEF1FB"><td style="padding:8px 12px;font-weight:bold;color:#293C95;vertical-align:top">Products &amp; Quantities</td><td style="padding:8px 12px">${modelQtyLines.map(l => `<div>${l}</div>`).join('')}</td></tr>` : ''}
              ${deliveryDeadline ? `<tr style="background:#EEF1FB"><td style="padding:8px 12px;font-weight:bold;color:#293C95">Deadline</td><td style="padding:8px 12px">${deliveryDeadline}</td></tr>` : ''}
            </table>
            <p style="font-size:13px;color:#6b7280">If you have any questions, please contact us at <a href="mailto:info@topelit.com" style="color:#293C95">info@topelit.com</a>.</p>
            <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0">
            <p style="font-size:12px;color:#9ca3af;margin:0">TopElit Technologies · topelit.com</p>
          </div>
        </body></html>`
      }).then(r => { if (!r.ok) console.error('❌ Customer quote confirmation email failed:', r.error?.response?.body || r.error?.message || r.error); }),
      // Internal notification
      notifyInternal({
        to: 'info@topelit.com',
        subject: `New Quote Request from ${companyName} (${country}) — ${quoteTicketId}`,
        html: `<h2>New Quote Request — ${quoteTicketId}</h2>
               <p><strong>Company:</strong> ${companyName}</p>
               <p><strong>Country:</strong> ${country}</p>
               <p><strong>Contact:</strong> ${contactName || '—'}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Phone:</strong> ${phone || '—'}</p>
               <p><strong>Industry:</strong> ${industry || '—'}</p>
               <p><strong>Products &amp; Quantities:</strong><ul>${modelsHtml}</ul></p>
               <p><strong>Deadline:</strong> ${deliveryDeadline || '—'}</p>
               <p><strong>Message:</strong> ${message || '—'}</p>
               ${attachHtml}
               <p><strong>Admin Link:</strong> <a href="https://topelit.com/admin/quotes/${quote._id}">View in Admin</a></p>`,
        text: `New Quote Request from ${companyName} – ${email} — ${quoteTicketId}`
      }).then(r => { if (!r.ok) console.error('❌ Admin quote notification email failed:', r.error?.response?.body || r.error?.message || r.error); })
    ]).catch(e => console.error('❌ Quote email Promise error:', e));
  } catch (err) {
    console.error('postRequestQuote error:', err);
    return res.redirect('/EN/request-a-quote?error=1');
  }
};


// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 2: BECOME A DISTRIBUTOR
// ═══════════════════════════════════════════════════════════════════════════════

exports.getBecomDistributor = async (req, res) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();

    const t = {
      EN: {
        pageTitle: 'Become a TopElit Distributor – Partner With Us',
        metaDescription: 'Join the TopElit global distributor network. Apply to become an authorised distributor of premium laboratory equipment.',
        ogTitle: 'Become a Distributor | TopElit',
        ogDescription: 'Partner with TopElit and distribute world-class laboratory equipment in your region.',
        ogImage: 'https://topelit.com/assets/Imgs/Icons/products/distributor-BC.png',
        heroTitle: 'Become a TopElit Distributor',
        heroSub: 'Partner with a leading European laboratory equipment manufacturer',
        whyTitle: 'Why Partner With TopElit?',
        whyPoints: ['Exclusive territorial rights', 'ISO 9001 certified product range', 'Marketing and technical support', 'Competitive margin structure', 'Training and certification programs', 'Dedicated partner account manager'],
        benefitsTitle: 'Partner Benefits',
        benefits: [
          { icon: '🏆', title: 'Premium Products', desc: 'Access to our full range of CE-certified lab equipment' },
          { icon: '📊', title: 'Business Growth', desc: 'Proven business model with strong market demand' },
          { icon: '🤝', title: 'Full Support', desc: 'Sales, technical and marketing support from our team' }
        ],
        whoTitle: 'Who We Are Looking For',
        whoDesc: 'We seek established companies with experience in laboratory or scientific equipment distribution, a strong local network, and a commitment to quality service.',
        formTitle: 'Distributor Application Form',
        labelCompany: 'Company Name', labelCountry: 'Country', labelWebsite: 'Company Website',
        labelOverview: 'Company Overview',
        overviewHint: 'Briefly describe your company, core activities, and experience in laboratory or scientific equipment.',
        labelEstablished: 'Company Established',
        labelBrands: 'Current Brands / Products You Distribute',
        labelIndustry: 'Industry Focus',
        industryHint: 'Select all that apply',
        labelSalesChannels: 'Sales Channels',
        labelSalesVolume: 'Estimated Annual Sales Volume (EUR)',
        labelTerritory: 'Requested Distribution Territory',
        territoryHint: 'Country or region you want to cover',
        labelMarket: 'Target Market / Customer Segments',
        marketHint: 'e.g. universities, hospitals, private labs, etc.',
        labelBrochure: 'Upload Company Profile / Brochure',
        labelContact: 'Contact Name', labelEmail: 'Email Address', labelPhone: 'Phone Number',
        btnSubmit: 'Submit Application',
        industryOptions: ['Universities / Research Labs', 'Hospitals / Clinical Labs', 'Industrial Laboratories', 'Pharmaceutical', 'Food & Beverage', 'Others'],
        salesChannelOptions: ['Direct Sales Team (Field Sales)', 'Distributors / Resellers Network', 'Online / eCommerce (Website / Marketplaces)', 'Public Tenders (Government / Universities / Public Hospitals)', 'Private Tenders / RFQs (Private Sector Projects)', 'Key Account Management (Large Institutions / Hospitals)', 'OEM / Project-Based Sales', 'Retail / Showroom Sales', 'Other (please specify)'],
        successMsg: 'Thank you for your application! Our partnership team will review it and contact you within 3 business days.',
        trustISO: 'ISO 9001 Certified', trustCE: 'CE Compliance', trustGlobal: '50+ Countries', trustTerritory: 'Exclusive Territory'
      },
      TR: {
        pageTitle: 'TopElit Distribütörü Olun – Ortaklık',
        metaDescription: 'TopElit global distribütör ağına katılın.',
        ogTitle: 'Distribütör Olun | TopElit',
        ogDescription: 'TopElit ile ortak olun ve bölgenizde dünya standartlarında laboratuvar ekipmanları dağıtın.',
        ogImage: 'https://topelit.com/assets/Imgs/Icons/products/distributor-BC.png',
        heroTitle: 'TopElit Distribütörü Olun',
        heroSub: 'Önde gelen Avrupalı laboratuvar ekipman üreticisiyle ortaklık kurun',
        whyTitle: 'Neden TopElit Ortağı Olmalısınız?',
        whyPoints: ['Özel bölge hakları', 'ISO 9001 sertifikalı ürün yelpazesi', 'Pazarlama ve teknik destek', 'Rekabetçi marj yapısı', 'Eğitim ve sertifikasyon programları', 'Özel hesap yöneticisi'],
        benefitsTitle: 'Ortak Avantajları',
        benefits: [
          { icon: '🏆', title: 'Premium Ürünler', desc: 'CE sertifikalı ürün yelpazemize tam erişim' },
          { icon: '📊', title: 'İş Büyümesi', desc: 'Güçlü pazar talebiyle kanıtlanmış iş modeli' },
          { icon: '🤝', title: 'Tam Destek', desc: 'Satış, teknik ve pazarlama desteği' }
        ],
        whoTitle: 'Kimleri Arıyoruz',
        whoDesc: 'Laboratuvar ekipmanı dağıtımında deneyimli, güçlü yerel ağa sahip köklü şirketler arıyoruz.',
        formTitle: 'Başvuru Formu',
        labelCompany: 'Şirket Adı', labelCountry: 'Ülke', labelWebsite: 'Şirket Web Sitesi',
        labelOverview: 'Şirket Genel Bakış',
        overviewHint: 'Şirketinizi, temel faaliyetlerini ve laboratuvar ekipmanlarındaki deneyimini kısaca açıklayın.',
        labelEstablished: 'Şirket Kuruluş Yılı',
        labelBrands: 'Mevcut Dağıttığınız Markalar / Ürünler',
        labelIndustry: 'Sektör Odağı',
        industryHint: 'Geçerli olanları seçin',
        labelSalesChannels: 'Satış Kanalları',
        labelSalesVolume: 'Tahmini Yıllık Satış Hacmi (EUR)',
        labelTerritory: 'Talep Edilen Dağıtım Bölgesi',
        territoryHint: 'Kapsam dahil etmek istediğiniz ülke veya bölge',
        labelMarket: 'Hedef Pazar / Müşteri Segmentleri',
        marketHint: 'örn. üniversiteler, hastaneler, özel laboratuvarlar, vb.',
        labelBrochure: 'Şirket Profili / Broşür Yükle',
        labelContact: 'İletişim Kişisi', labelEmail: 'E-posta', labelPhone: 'Telefon',
        btnSubmit: 'Başvuru Gönder',
        industryOptions: ['Üniversiteler / Araştırma Laboratuvarları', 'Hastaneler / Klinik Laboratuvarlar', 'Endüstriyel Laboratuvarlar', 'İlaç', 'Gıda & İçecek', 'Diğer'],
        salesChannelOptions: ['Doğrudan Satış Ekibi (Saha Satışı)', 'Distribütör / Bayi Ağı', 'Online / e-Ticaret (Web Sitesi / Pazaryerleri)', 'Kamu İhaleleri (Devlet / Üniversiteler / Kamu Hastaneleri)', 'Özel İhaleler / Teklif Talepleri (Özel Sektör Projeleri)', 'Kilit Hesap Yönetimi (Büyük Kurumlar / Hastaneler)', 'OEM / Proje Bazlı Satış', 'Perakende / Showroom Satışı', 'Diğer (lütfen belirtin)'],
        successMsg: 'Başvurunuz için teşekkürler! Ortaklık ekibimiz 3 iş günü içinde sizinle iletişime geçecektir.',
        trustISO: 'ISO 9001 Sertifikalı', trustCE: 'CE Uyumluluğu', trustGlobal: '50+ Ülke', trustTerritory: 'Özel Bölge Hakları'
      },
    };

    const tr = t[lang] || t.TR;
    res.render('customer/become-a-distributor', {
      lang,
      ...tr,
      path: `/${lang}/become-a-distributor`,
      success: req.query.success === '1',
      error: req.query.error || null,
      recaptchaEnabled: RECAPTCHA_ENABLED
    });
  } catch (err) {
    console.error('getBecomDistributor error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};

exports.postDistributorApplication = async (req, res) => {
  try {
    const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.connection.remoteAddress;
    const {
      companyName, country, website, companyOverview,
      companyEstablished, annualSalesVolume, distributionTerritory,
      currentBrands, targetMarket,
      contactName, email, phone, lang
    } = req.body;

    const industryFocus = [].concat(req.body.industryFocus || []).filter(Boolean);
    const salesChannels = [].concat(req.body.salesChannels || []).filter(Boolean);
    const salesChannelsOther = req.body.salesChannelsOther || '';

    if (!companyName || !country || !email || !contactName) {
      return res.redirect(`/${lang || 'TR'}/become-a-distributor?error=1`);
    }

    // --- reCAPTCHA verification ---
    const recaptchaToken = req.body['g-recaptcha-response'];
    if (RECAPTCHA_ENABLED) {
      if (!recaptchaToken) {
        console.error('❌ Missing reCAPTCHA token (distributor application)');
        return res.redirect(`/${lang || 'TR'}/become-a-distributor?error=1`);
      }
      const { data: rcData } = await axios.post('https://www.google.com/recaptcha/api/siteverify', null, {
        params: { secret: process.env.RECAPTCHA_SECRET_KEY, response: recaptchaToken },
        timeout: 5000
      });
      if (!rcData?.success || Number(rcData?.score) < 0.5) {
        console.error('❌ reCAPTCHA failed (distributor application):', rcData);
        return res.redirect(`/${lang || 'TR'}/become-a-distributor?error=1`);
      }
    }

    // Upload brochure to Cloudinary if provided
    let companyProfileUrl = '';
    if (req.file && req.file.buffer) {
      try {
        const ext = path.extname(req.file.originalname).toLowerCase();
        const isImage = ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
        const publicId = `distributor-brochure-${Date.now()}${ext}`;
        companyProfileUrl = await new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            {
              folder: 'draglab/distributors',
              resource_type: isImage ? 'image' : 'raw',
              public_id: publicId,
              use_filename: false
            },
            (err, result) => { if (err) reject(err); else resolve(result.secure_url); }
          ).end(req.file.buffer);
        });
      } catch (uploadErr) {
        console.error('Distributor brochure upload error:', uploadErr);
      }
    }

    const app = new DistributorApplication({
      companyName, country, website, companyOverview,
      companyEstablished, industryFocus, salesChannels, salesChannelsOther,
      annualSalesVolume, companyProfileUrl,
      distributionTerritory, currentBrands, targetMarket,
      contactName, email, phone,
      lang: (lang || 'TR').toUpperCase(),
      ipAddress: ip
    });
    await app.save();

    res.redirect(`/${(lang || 'TR').toUpperCase()}/become-a-distributor?success=1`);

    // Send emails async after redirect
    const distTicketId = `DA-${app._id.toString().slice(-6).toUpperCase()}`;
    Promise.all([
      // Confirmation to applicant — use sendViaSendGrid to bypass SMTP
      sendViaSendGrid({
        to: email,
        subject: `Your Distributor Application Has Been Received – TopElit (${distTicketId})`,
        html: `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#1a1a2e;max-width:600px;margin:0 auto;padding:20px">
          <div style="background:#293C95;padding:24px 28px;border-radius:8px 8px 0 0">
            <h1 style="color:#fff;margin:0;font-size:22px">TopElit Technologies</h1>
            <p style="color:rgba(255,255,255,0.75);margin:4px 0 0;font-size:13px">topelit.com</p>
          </div>
          <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 8px 8px;padding:28px">
            <h2 style="color:#293C95;margin-top:0">Distributor Application Received</h2>
            <p>Dear <strong>${contactName}</strong>,</p>
            <p>Thank you for applying to become a TopElit distributor. We have received your application and our partnership team will review it and contact you shortly.</p>
            <table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:14px">
              <tr style="background:#EEF1FB"><td style="padding:8px 12px;font-weight:bold;color:#293C95;width:40%">Reference</td><td style="padding:8px 12px">${distTicketId}</td></tr>
              <tr><td style="padding:8px 12px;font-weight:bold;color:#293C95">Company</td><td style="padding:8px 12px">${companyName}</td></tr>
              <tr style="background:#EEF1FB"><td style="padding:8px 12px;font-weight:bold;color:#293C95">Country</td><td style="padding:8px 12px">${country}</td></tr>
              ${website ? `<tr><td style="padding:8px 12px;font-weight:bold;color:#293C95">Website</td><td style="padding:8px 12px">${website}</td></tr>` : ''}
              ${distributionTerritory ? `<tr style="background:#EEF1FB"><td style="padding:8px 12px;font-weight:bold;color:#293C95">Territory</td><td style="padding:8px 12px">${distributionTerritory}</td></tr>` : ''}
              ${industryFocus.length ? `<tr><td style="padding:8px 12px;font-weight:bold;color:#293C95">Industry Focus</td><td style="padding:8px 12px">${industryFocus.join(', ')}</td></tr>` : ''}
            </table>
            <p style="font-size:13px;color:#6b7280">If you have any questions, please contact us at <a href="mailto:info@topelit.com" style="color:#293C95">info@topelit.com</a>.</p>
            <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0">
            <p style="font-size:12px;color:#9ca3af;margin:0">TopElit Technologies · topelit.com</p>
          </div>
        </body></html>`
      }),
      // Internal notification
      notifyInternal({
        to: 'info@topelit.com',
        subject: `New Distributor Application from ${companyName} (${country}) — ${distTicketId}`,
        html: `<h2>New Distributor Application — ${distTicketId}</h2>
               <p><strong>Company:</strong> ${companyName}</p>
               <p><strong>Country:</strong> ${country}</p>
               <p><strong>Website:</strong> ${website || '—'}</p>
               <p><strong>Overview:</strong> ${companyOverview || '—'}</p>
               <p><strong>Company Established:</strong> ${companyEstablished || '—'}</p>
               <p><strong>Industry Focus:</strong> ${industryFocus.length ? industryFocus.join(', ') : '—'}</p>
               <p><strong>Sales Channels:</strong> ${salesChannels.length ? salesChannels.join(', ') : '—'}${salesChannelsOther ? ` — Other: ${salesChannelsOther}` : ''}</p>
               <p><strong>Annual Sales Volume:</strong> ${annualSalesVolume || '—'}</p>
               <p><strong>Distribution Territory:</strong> ${distributionTerritory || '—'}</p>
               <p><strong>Current Brands:</strong> ${currentBrands || '—'}</p>
               <p><strong>Target Market:</strong> ${targetMarket || '—'}</p>
               <p><strong>Contact:</strong> ${contactName}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Phone:</strong> ${phone || '—'}</p>
               ${companyProfileUrl ? `<p><strong>Brochure:</strong> <a href="${companyProfileUrl}">${companyProfileUrl}</a></p>` : ''}
               <p><strong>Admin Link:</strong> <a href="https://topelit.com/admin/distributor-applications/${app._id}">View in Admin</a></p>`,
        text: `New Distributor Application from ${companyName} – ${email} — ${distTicketId}`
      })
    ]).catch(e => console.error('❌ Distributor email error:', e));
  } catch (err) {
    console.error('postDistributorApplication error:', err);
    return res.redirect('/EN/become-a-distributor?error=1');
  }
};


// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 3: KNOWLEDGE BASE / FAQ
// ═══════════════════════════════════════════════════════════════════════════════

exports.getKnowledgeBase = async (req, res) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();
    const langKey = lang.toLowerCase();
    const activeCategory = req.query.category || 'All';
    const activeProduct  = req.query.product  || '';

    const query = { [`translations.${langKey}.status`]: 'published' };
    if (activeCategory && activeCategory !== 'All') query.category = activeCategory;
    if (activeProduct) query.relatedProducts = activeProduct;

    const rawFaqs = await FAQ.find(query).sort({ category: 1, order: 1 }).lean();

    // Map to flat objects for the template
    const faqs = rawFaqs.map(f => ({
      _id:      f._id,
      category: f.category,
      order:    f.order,
      question: f.translations?.[langKey]?.question || '',
      answer:   f.translations?.[langKey]?.answer   || ''
    }));

    // Group by category
    const grouped = {};
    faqs.forEach(faq => {
      if (!grouped[faq.category]) grouped[faq.category] = [];
      grouped[faq.category].push(faq);
    });

    // Build list of products that appear in published FAQs for this language (for filter dropdown)
    const allPublished = await FAQ.find({ [`translations.${langKey}.status`]: 'published' })
      .select('relatedProducts relatedProductNames').lean();
    const productMap = {};
    allPublished.forEach(function(f) {
      (f.relatedProducts || []).forEach(function(id, idx) {
        if (id && !productMap[id]) {
          productMap[id] = (f.relatedProductNames || [])[idx] || id;
        }
      });
    });
    const filterProducts = Object.entries(productMap)
      .map(function([id, name]) { return { id, name }; })
      .sort(function(a, b) { return a.name.localeCompare(b.name); });

    const categories = ['All', 'Installation', 'Maintenance', 'Troubleshooting', 'Warranty', 'Product Usage', 'General'];

    const t = {
      EN: { pageTitle: 'Knowledge Base & FAQ – TopElit', metaDescription: 'Find answers to frequently asked questions about TopElit laboratory equipment installation, maintenance, and troubleshooting.', heroTitle: 'Knowledge Base', heroSub: 'Answers to your most common questions', searchPlaceholder: 'Search questions...', noResults: 'No FAQs found for this category yet.', filterByProduct: 'All Products', ogTitle: 'Knowledge Base | TopElit', ogDescription: 'FAQ and support articles for TopElit laboratory equipment.' },
      TR: { pageTitle: 'Bilgi Bankası & SSS – TopElit', metaDescription: 'TopElit laboratuvar ekipmanları hakkında sık sorulan sorulara cevaplar bulun.', heroTitle: 'Bilgi Bankası', heroSub: 'En sık sorulan sorularınızın yanıtları', searchPlaceholder: 'Soru ara...', noResults: 'Bu kategori için henüz SSS bulunmamaktadır.', filterByProduct: 'Tüm ürünler', ogTitle: 'Bilgi Bankası | TopElit', ogDescription: 'TopElit laboratuvar ekipmanları için SSS.' },
    };

    const tr = t[lang] || t.TR;
    res.render('customer/knowledge-base', {
      lang, ...tr, faqs, grouped, categories, activeCategory, activeProduct, filterProducts,
      path: `/${lang}/knowledge-base`
    });
  } catch (err) {
    console.error('getKnowledgeBase error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};

exports.getKnowledgeBaseCategory = async (req, res) => {
  req.query.category = req.params.category;
  return exports.getKnowledgeBase(req, res);
};


// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 4: CASE STUDIES
// ═══════════════════════════════════════════════════════════════════════════════

exports.getCaseStudies = async (req, res) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();
    const langKey = lang.toLowerCase();

    const caseStudies = await CaseStudy.find({ status: 'published' }).sort({ createdAt: -1 }).lean();

    // Attach localized display data
    const localizedStudies = caseStudies.map(cs => {
      const tr = cs.translations?.[langKey] || cs.translations?.en || {};
      return {
        ...cs,
        displayTitle: tr.title || cs.title || '',
        displaySummary: tr.summary || '',
        displaySlug: tr.slug || cs.slug || cs._id.toString()
      };
    });

    const t = {
      EN: { pageTitle: 'Case Studies – TopElit Laboratory Equipment', metaDescription: 'Real-world success stories from our global laboratory clients.', heroTitle: 'Case Studies', heroSub: 'Real solutions. Proven results.', readMore: 'Read More', ogTitle: 'Case Studies | TopElit', ogDescription: 'Discover how TopElit equipment has solved laboratory challenges worldwide.' },
      TR: { pageTitle: 'Vaka Çalışmaları – TopElit Laboratuvar Ekipmanları', metaDescription: 'Küresel laboratuvar müşterilerimizden gerçek başarı hikayeleri.', heroTitle: 'Vaka Çalışmaları', heroSub: 'Gerçek çözümler. Kanıtlanmış sonuçlar.', readMore: 'Devamını Oku', ogTitle: 'Vaka Çalışmaları | TopElit', ogDescription: 'TopElit ekipmanlarının dünya genelindeki laboratuvar sorunlarını nasıl çözdüğünü keşfedin.' },
    };

    const tr = t[lang] || t.TR;
    res.render('customer/case-studies', {
      lang, ...tr, caseStudies: localizedStudies,
      path: `/${lang}/case-studies`
    });
  } catch (err) {
    console.error('getCaseStudies error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};

exports.getCaseStudyDetail = async (req, res) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();
    const langKey = lang.toLowerCase();
    const { slug } = req.params;

    const cs = await CaseStudy.findOne({
      $or: [{ slug }, { [`translations.${langKey}.slug`]: slug }],
      status: 'published'
    }).lean();

    if (!cs) return res.status(404).render('404', { pageTitle: 'Not Found', path: '/', isAuthenticated: false });

    const tr = cs.translations?.[langKey] || cs.translations?.en || {};
    const display = {
      title: tr.title || cs.title || '',
      clientProfile: tr.clientProfile || '',
      problem: tr.problem || cs.problem || '',
      solution: tr.solution || cs.solution || '',
      results: tr.results || cs.results || '',
      summary: tr.summary || ''
    };

    const t = {
      EN: { pageTitle: `${display.title} – TopElit Case Study`, clientProfile: 'Client Profile', problem: 'The Challenge', solution: 'Our Solution', results: 'Results Achieved', productsUsed: 'Products Used', backLink: 'Back to Case Studies', ogTitle: `${display.title} | TopElit`, ogDescription: display.summary || display.problem },
      TR: { pageTitle: `${display.title} – TopElit Vaka Çalışması`, clientProfile: 'Müşteri Profili', problem: 'Zorluk', solution: 'Çözümümüz', results: 'Elde Edilen Sonuçlar', productsUsed: 'Kullanılan Ürünler', backLink: 'Vaka Çalışmalarına Dön', ogTitle: `${display.title} | TopElit`, ogDescription: display.summary || display.problem },
    };

    const translations = t[lang] || t.TR;
    res.render('customer/case-study-detail', {
      lang, ...translations, caseStudy: cs, display,
      path: `/${lang}/case-studies/${slug}`
    });
  } catch (err) {
    console.error('getCaseStudyDetail error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};


// ═══════════════════════════════════════════════════════════════════════════════
// PAGE 5: LABORATORY GLOSSARY
// ═══════════════════════════════════════════════════════════════════════════════

exports.getLaboratoryGlossary = async (req, res) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();
    const langKey = lang.toLowerCase();

    const [terms, categories] = await Promise.all([
      Glossary.find({ status: 'published' }).sort({ letter: 1, term: 1 }).lean(),
      GlossaryCategory.find().sort({ name: 1 }).lean()
    ]);

    // Attach localized display data & group by letter
    const grouped = {};
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    terms.forEach(term => {
      const tr = term.translations?.[langKey] || term.translations?.en || {};
      const displayTerm = tr.term || term.term;
      const displayDef = tr.definition || term.definition;
      const letter = (term.letter || displayTerm.charAt(0).toUpperCase());
      if (!grouped[letter]) grouped[letter] = [];
      grouped[letter].push({ ...term, displayTerm, displayDef });
    });

    const availableLetters = Object.keys(grouped).sort();

    const t = {
      EN: { pageTitle: 'Laboratory Glossary – TopElit', metaDescription: 'Comprehensive glossary of laboratory equipment terms and definitions.', heroTitle: 'Laboratory Glossary', heroSub: 'Your A–Z guide to laboratory equipment terminology', searchPlaceholder: 'Search terms...', noResults: 'No terms found.', ogTitle: 'Laboratory Glossary | TopElit', ogDescription: 'Browse definitions of laboratory equipment terms from A to Z.' },
      TR: { pageTitle: 'Laboratuvar Sözlüğü – TopElit', metaDescription: 'Kapsamlı laboratuvar ekipman terimleri ve tanımları sözlüğü.', heroTitle: 'Laboratuvar Sözlüğü', heroSub: 'A\'dan Z\'ye laboratuvar ekipman terminoloji rehberiniz', searchPlaceholder: 'Terim ara...', noResults: 'Terim bulunamadı.', ogTitle: 'Laboratuvar Sözlüğü | TopElit', ogDescription: 'A\'dan Z\'ye laboratuvar ekipman terimi tanımları.' },
    };

    const tr = t[lang] || t.TR;
    res.render('customer/laboratory-glossary', {
      lang, ...tr, grouped, alphabet, availableLetters, categories,
      path: `/${lang}/laboratory-glossary`
    });
  } catch (err) {
    console.error('getLaboratoryGlossary error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};

exports.getGlossaryTerm = async (req, res) => {
  try {
    const lang = (req.params.lang || 'TR').toUpperCase();
    const langKey = lang.toLowerCase();
    const { slug } = req.params;

    const term = await Glossary.findOne({ slug, status: 'published' }).lean();
    if (!term) return res.status(404).render('404', { pageTitle: 'Not Found', path: '/', isAuthenticated: false });

    const tr = term.translations?.[langKey] || term.translations?.en || {};
    const display = {
      term: tr.term || term.term,
      definition: tr.definition || term.definition,
      description: tr.description || term.description || ''
    };

    const t = {
      EN: { pageTitle: `${display.term} – Laboratory Glossary | TopElit`, metaDescription: display.definition, whyItMatters: 'Why It Matters', whereUsed: 'Where It\'s Used', relatedProducts: 'Related Products', backLink: 'Back to Glossary', ogTitle: `${display.term} | TopElit Glossary`, ogDescription: display.definition },
      TR: { pageTitle: `${display.term} – Laboratuvar Sözlüğü | TopElit`, metaDescription: display.definition, whyItMatters: 'Neden Önemli', whereUsed: 'Nerede Kullanılır', relatedProducts: 'İlgili Ürünler', backLink: 'Sözlüğe Dön', ogTitle: `${display.term} | TopElit Sözlük`, ogDescription: display.definition },
    };

    const translations = t[lang] || t.TR;
    res.render('customer/glossary-term', {
      lang, ...translations, term, display,
      path: `/${lang}/laboratory-glossary/${slug}`
    });
  } catch (err) {
    console.error('getGlossaryTerm error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};


exports.getTestimonials = async (req, res) => {
  const lang = (req.params.lang || 'TR').toUpperCase();
  const t = {
    EN: { pageTitle: 'Customer Testimonials – TopElit', metaDescription: 'See what laboratory professionals from 70+ countries say about TopElit equipment and service.', heroTitle: 'What Our Customers Say', heroSub: 'Trusted by 500+ laboratories in 70+ countries worldwide.', ogTitle: 'Customer Testimonials | TopElit', ogDescription: 'Read testimonials from laboratory professionals worldwide about TopElit.', filterLabel: 'Filter by:', allIndustries: 'All Industries', allProducts: 'All Products', allCountries: 'All Countries', resetLabel: 'Reset', sectionTitle: 'All Testimonials', ctaTitle: 'Ready to Join Them?', ctaDesc: 'Partner with TopElit and experience world-class laboratory equipment.', btnQuote: 'Request Quote', btnContact: 'Contact Us', btnDistributor: 'Become a Distributor' },
    TR: { pageTitle: "Müşteri Görüşleri – TopElit", metaDescription: "TopElit hakkında 70'ten fazla ülkeden laboratuvar profesyonellerinin görüşlerini okuyun.", heroTitle: "Müşterilerimiz Ne Diyor", heroSub: "70'ten fazla ülkede 500'den fazla laboratuvarın güveni.", ogTitle: "Müşteri Görüşleri | TopElit", ogDescription: "TopElit hakkında dünya genelindeki laboratuvar profesyonellerinin görüşleri.", filterLabel: "Filtrele:", allIndustries: "Tüm Sektörler", allProducts: "Tüm Ürünler", allCountries: "Tüm Ülkeler", resetLabel: "Sıfırla", sectionTitle: "Tüm Görüşler", ctaTitle: "Katılmaya Hazır Mısınız?", ctaDesc: "TopElit ile ortak olun ve dünya standartlarında laboratuvar ekipmanı deneyimleyin.", btnQuote: "Teklif İste", btnContact: "İletişim", btnDistributor: "Distribütör Ol" },
  };
  const tr = t[lang] || t.TR;
  const langKey = lang.toLowerCase();
  try {
    const raw = await Testimonial.find().sort({ featured: -1, createdAt: -1 }).lean();

    // Only show testimonials that are explicitly published in the current language
    const testimonials = raw.map(function(doc) {
      const tr = (doc.translations || {})[langKey];
      if (!tr || tr.status !== 'published' || !tr.quote) return null;
      return Object.assign({}, doc, { quote: tr.quote });
    }).filter(Boolean);

    const industries = [...new Set(testimonials.map(t2 => t2.industry).filter(Boolean))].sort();
    const products   = [...new Set(testimonials.map(t2 => t2.productName).filter(Boolean))].sort();
    const countries  = [...new Set(testimonials.map(t2 => t2.country).filter(Boolean))].sort();
    const featured   = testimonials.filter(t2 => t2.featured);
    res.render('customer/testimonials', {
      lang, ...tr, testimonials, featured, industries, products, countries,
      path: '/' + lang + '/testimonials'
    });
  } catch (err) {
    console.error('getTestimonials error:', err);
    res.status(500).render('500', { pageTitle: 'Error', path: '/', isAuthenticated: false });
  }
};

// ── Accessories ───────────────────────────────────────────────────────────────

// applicableProducts[].productName / models[].modelName are captured once (in
// English) when the accessory is saved in admin. Re-resolve them against the
// live Product/Model documents so the displayed names follow the page language.
async function localizeApplicableProducts(accessoryDocs, lang) {
  const productIds = [...new Set(
    accessoryDocs
      .flatMap(acc => acc.applicableProducts || [])
      .map(ap => ap.productId)
      .filter(Boolean)
      .map(id => String(id))
  )];
  if (!productIds.length) return;

  const products = await Product.find({ _id: { $in: productIds } })
    .select(`_id Language.${lang} Language.TR Models._id Models.Language.${lang} Models.Language.TR`)
    .lean();
  const productsById = new Map(products.map(p => [String(p._id), p]));

  accessoryDocs.forEach(acc => {
    acc.applicableProducts = (acc.applicableProducts || []).map(ap => {
      const prod = ap.productId ? productsById.get(String(ap.productId)) : null;
      const productName = prod
        ? (prod.Language?.[lang]?.[0]?.ProductName || prod.Language?.TR?.[0]?.ProductName || ap.productName)
        : ap.productName;

      const models = (ap.models || []).map(m => {
        const modelDoc = prod ? (prod.Models || []).find(pm => String(pm._id) === String(m.modelId)) : null;
        const modelName = modelDoc
          ? (modelDoc.Language?.[lang]?.[0]?.ModelName || modelDoc.Language?.TR?.[0]?.ModelName || m.modelName)
          : m.modelName;
        return { ...m, modelName };
      });

      return { ...ap, productName, models };
    });
  });
}

exports.getAccessories = async (req, res) => {
  const lang    = (req.params.lang || 'TR').toUpperCase();
  const langKey = lang.toLowerCase();
  const series  = req.query.series || '';
  const model   = req.query.model  || '';

  const seoMap = {
    EN: { pageTitle: 'Accessories - TopElit', metaDescription: 'Browse TopElit laboratory equipment accessories. Filter by product series and model.' },
    TR: { pageTitle: 'Aksesuarlar - TopElit', metaDescription: 'TopElit laboratuvar ekipmanı aksesuarlarına göz atın.' },
  };
  const seo = seoMap[lang] || seoMap.TR;

  try {
    // Build filter — show only accessories published in the requested language
    const filter = { [`langStatus.${langKey}`]: 'published' };
    if (series) filter['applicableProducts.productSlug'] = series;
    if (model && mongoose.isValidObjectId(model)) {
      filter['applicableProducts.models.modelId'] = new mongoose.Types.ObjectId(model);
    }

    const accessories = await Accessory.find(filter).sort({ createdAt: -1 }).lean();
    await localizeApplicableProducts(accessories, lang);

    // Build series list from ALL products regardless of whether any accessory is linked
    // Sorted oldest → newest (by creation date) so the dropdown follows product history
    const allProducts = await Product.find({ isDraft: false, [`Language.${lang}.0.publish`]: true })
      .select(`_id slug createdAt Language.${lang} Language.TR Models._id Models.slug Models.Language.${lang} Models.Language.TR`)
      .sort({ createdAt: 1 })
      .lean();

    const allSeries = allProducts
      .map(p => {
        const name = p.Language?.[lang]?.[0]?.ProductName
                  || p.Language?.TR?.[0]?.ProductName
                  || p.slug
                  || '';
        const models = (p.Models || []).map(m => ({
          _id:       String(m._id),
          modelName: m.Language?.[lang]?.[0]?.ModelName || m.Language?.TR?.[0]?.ModelName || 'Model',
          slug:      m.slug || ''
        }));
        return { productId: p._id, productSlug: p.slug || '', productName: name, models };
      })
      .filter(s => s.productSlug);

    // Build model list for the selected series (for model filter dropdown — initial render)
    let seriesModels = [];
    if (series) {
      const selectedSeriesEntry = allSeries.find(s => s.productSlug === series);
      if (selectedSeriesEntry) seriesModels = selectedSeriesEntry.models;
    }

    const uiText = {
      EN: { hero: 'Accessories', heroCta: 'Find the right accessory for your equipment', filterSeries: 'Filter by Series', filterModel: 'Filter by Model', allSeries: 'All Series', allModels: 'All Models', apply: 'Apply', reset: 'Reset', viewBtn: 'View', noResults: 'No accessories found.' },
      TR: { hero: 'Aksesuarlar', heroCta: 'Ekipmanınız için doğru aksesuarı bulun', filterSeries: 'Seriye Göre Filtrele', filterModel: 'Modele Göre Filtrele', allSeries: 'Tüm Seriler', allModels: 'Tüm Modeller', apply: 'Uygula', reset: 'Sıfırla', viewBtn: 'İncele', noResults: 'Aksesuar bulunamadı.' },
    };
    const ui = uiText[lang] || uiText.TR;

    res.render('customer/accessories', {
      lang,
      accessories,
      allSeries,
      seriesModels,
      selectedSeries: series,
      selectedModel:  model,
      ui,
      pageTitle:       seo.pageTitle,
      metaDescription: seo.metaDescription
    });
  } catch (err) {
    console.error('getAccessories error:', err);
    res.redirect('/');
  }
};

exports.getAccessoryDetails = async (req, res) => {
  const lang    = (req.params.lang || 'TR').toUpperCase();
  const langKey = lang.toLowerCase();
  const { slug } = req.params;

  try {
    const accessory = await Accessory.findOne({ slug, status: 'published' }).lean();
    if (!accessory) return res.redirect('/' + langKey + '/accessories');
    await localizeApplicableProducts([accessory], lang);

    const description = accessory.description?.[langKey] || accessory.description?.en || '';

    const uiText = {
      EN: { back: '← Back to Accessories', articleNum: 'Article No.', applicableFor: 'Applicable For', descTitle: 'Description' },
      TR: { back: '← Aksesuarlara Dön',   articleNum: 'Makale No.',       applicableFor: 'Uygulanabilir',  descTitle: 'Açıklama' },
    };
    const ui = uiText[lang] || uiText.TR;

    res.render('customer/accessory-details', {
      lang,
      accessory,
      description,
      ui,
      pageTitle:       accessory.name + ' - TopElit',
      metaDescription: ''
    });
  } catch (err) {
    console.error('getAccessoryDetails error:', err);
    res.redirect('/');
  }
};
