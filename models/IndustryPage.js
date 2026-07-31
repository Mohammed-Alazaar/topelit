const mongoose = require('mongoose');

const industryPageSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  sharedImages: {
    slideImage: String,
    introImage: String,
  },
  Language: {
    EN: [{
      slideTitle: String,
      slideSubTitle: String,
      slideDesc: String,
      introTitle: String,
      introDesc: String,
      features: [{
        FeatureName: String,
        FeatureDesc: String,
        FeatureImage: String
      }]
    }],
    TR: [{
      slideTitle: String,
      slideSubTitle: String,
      slideDesc: String,
      introTitle: String,
      introDesc: String,
      features: [{
        FeatureName: String,
        FeatureDesc: String
      }]
    }]
  },
  frequentlyUsedProducts: {
    EN: [{
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      text: String
    }],
    TR: [{
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      text: String
    }]
  },
  isDraft: Boolean
}, { timestamps: true, updateTimestamps: true });

module.exports = mongoose.model('IndustryPage', industryPageSchema);
