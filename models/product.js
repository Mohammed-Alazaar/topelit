const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const KeywordsByLangSchema = new Schema({
  EN: { type: [String], default: [] },
  TR: { type: [String], default: [] }
}, { _id: false });


const ModelsSchema = new Schema({
    ModelPhotos: [{ type: String }],
    overviewThumbnail: { type: String },
    modelcapacity: { type: String },
    industrySlugs: [{ type: String }], // References to IndustryPage slugs (max 4)

    // ✅ NEW: identification & pricing (global, not translated per-language)
    articleNumber: { type: String, default: '' },
    brand: { type: String, default: '' },
    price: { type: Number, default: null },
    currency: { type: String, enum: ['TL', 'EURO', 'USD'], default: 'TL' },
    includeTax: { type: Boolean, default: false },
      // ✅ NEW: model-level SEO
  tags:  { type: KeywordsByLangSchema, default: () => ({}) }, // localized keywords
  meta: {
    EN: { title: String, description: String },
    TR: { title: String, description: String }
  },

    Language: {
        EN: [{
            ModelName: { type: String },
            ModelNameDesc: { type: String },
            ModelDesc: { type: String },
            overview: [{
                overviewName: { type: String },
                overviewDesc: { type: String },
                overviewImage: { type: String }
            }],
            industry: [{
                industryName: { type: String },
                industryImage: { type: String },
                industryLogo: { type: String }
            }],
            technicalSpecifications: [{
                sectionTitle: { type: String },
                rows: [{
                    title: { type: String },
                    value: { type: String }
                }]
            }],
            downloads: [{
                fileName: String,
                filePath: String,
                fileSize: String,
                fileCategory: String,
                fileProductCategory: String
            }],
            publish: {
                type: Boolean,
                default: false
            }
        }],
        TR: [{
            ModelName: { type: String },
            ModelNameDesc: { type: String },
            ModelDesc: { type: String },
            ModelApplications: { type: String },
            overview: [{
                overviewName: { type: String },
                overviewDesc: { type: String }
            }],
            industry: [{
                industryName: { type: String }
            }],
            technicalSpecifications: [{
                sectionTitle: { type: String },
                rows: [{
                    title: { type: String },
                    value: { type: String }
                }]
            }],
            downloads: [{
                fileName: String,
                filePath: String,
                fileSize: String,
                fileCategory: String,
                fileProductCategory: String
            }],
            publish: {
                type: Boolean,
                default: false
            }
        }]
    },
    isPublished: { type: Boolean, default: false },
    slug: { type: String, required: false }, // ✅ Model slug

}, { timestamps: true });

const productSchema = new Schema({
    ProductThumbnail: { type: String },
    ProductSketch: { type: String },

  // ✅ New: SEO fields
  tags: { type: KeywordsByLangSchema, default: () => ({}) },  // localized keyword tags
  meta: {
    EN: { title: String, description: String },
    TR: { title: String, description: String }
  },

    Language: {
        EN: [{
            ProductName: { type: String, required: false },          // ✅ No required — TR is the required language
            ProductNameDesc: { type: String, required: false },       // ✅ No required — TR is the required language
            ProductDesc: { type: String, required: false },           // ✅ No required — TR is the required language
            WhyProductDesc: { type: String, required: false },
            publish: {
                type: Boolean,
                default: false
            }
        }],
        TR: [{
            // ✅ No hard schema-level required: a blunt `!isDraft` check here would block
            // saving ANY edit (even unrelated ones) on every already-existing, non-draft
            // product until its Turkish copy is written. "TR required to publish" is
            // already correctly enforced at the right time by the admin controllers
            // (postAddProduct/postEditProduct's validateThisLanguage check), which only
            // fires when a language is actually being published, and surfaces a friendly
            // inline form error instead of an unhandled validation exception.
            ProductName: { type: String, required: false },
            ProductNameDesc: { type: String, required: false },
            ProductDesc: { type: String, required: false },
            WhyProductDesc: { type: String, required: false },
            publish: {
                type: Boolean,
                default: false
            }
        }],
    },
    Models: [ModelsSchema],
    isDraft: { type: Boolean, default: false },
    slug: { type: String, required: false, unique: true }, // ✅ Product slug

}, { timestamps: true });

// ✅ Weighted text index for search (names + desc + tags)
productSchema.index({
 // ===== Product fields =====
  'Language.EN.0.ProductName': 'text',
  'Language.EN.0.ProductNameDesc': 'text',
  'Language.EN.0.ProductDesc': 'text',
  'tags.EN': 'text',

  'Language.TR.0.ProductName': 'text',
  'Language.TR.0.ProductDesc': 'text',
  'tags.TR': 'text',

  // ===== Model fields (nested under product.Models[]) =====
  'Models.Language.EN.0.ModelName': 'text',
  'Models.Language.EN.0.ModelDesc': 'text',
  'Models.tags.EN': 'text',

  'Models.Language.TR.0.ModelName': 'text',
  'Models.Language.TR.0.ModelDesc': 'text',
  'Models.tags.TR': 'text'
}, {
  weights: {
    // Product weights
    'Language.EN.0.ProductName': 10,
    'Language.TR.0.ProductName': 10,

    'Language.EN.0.ProductDesc': 5,
    'Language.TR.0.ProductDesc': 5,

    'tags.EN': 8, 'tags.TR': 8,

    // Model weights (mirror products)
    'Models.Language.EN.0.ModelName': 10,
    'Models.Language.TR.0.ModelName': 10,

    'Models.Language.EN.0.ModelDesc': 5,
    'Models.Language.TR.0.ModelDesc': 5,

    'Models.tags.EN': 8, 'Models.tags.TR': 8
  },
  name: 'products_text_index_multilang'
});

// Query-support indexes
productSchema.index({ isDraft: 1 });                          // used in most find() calls
productSchema.index({ isDraft: 1, slug: 1 });                  // product page lookups
productSchema.index({ 'Language.EN.0.publish': 1 });
productSchema.index({ 'Language.TR.0.publish': 1 });

module.exports = mongoose.model('Product', productSchema);
