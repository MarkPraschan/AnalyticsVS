import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const affiliateSchema = z.object({
  enabled: z.boolean(),
  url: z.string().url().optional(),
  commission: z.string().optional(),
  /** Extra partner terms shown on /disclosure/ (e.g. referral discounts). */
  notes: z.string().optional(),
});

const pricingTierSchema = z.object({
  limit: z.number(),
  /** Null means the vendor publishes this band as contact-only. */
  price: z.number().nullable(),
  label: z.string().optional(),
});

const pricingSchema = z.object({
  model: z.enum([
    'free',
    'monthly_pageviews',
    'monthly_events',
    'tiered_sessions',
    'custom',
  ]),
  currency: z.string().default('USD'),
  tiers: z.array(pricingTierSchema).optional(),
  basePrice: z.number().optional(),
  freeLimit: z.number().optional(),
  hasFreeTrial: z.boolean().optional(),
  notes: z.string().optional(),
  projectLimits: z
    .object({
      included: z.number().optional(),
      unlimited: z.boolean().optional(),
      plans: z
        .array(
          z.object({
            name: z.string(),
            maxProjects: z.number(),
            notes: z.string().optional(),
          }),
        )
        .optional(),
      billingModel: z.enum(['per_site', 'tiered']).optional(),
      notes: z.string().optional(),
    })
    .optional(),
});

const featuresSchema = z.object({
  cookieless: z.boolean().optional(),
  gdpr_compliant: z.boolean().optional(),
  real_time: z.boolean().optional(),
  custom_events: z.boolean().optional(),
  funnels: z.boolean().optional(),
  heatmaps: z.boolean().optional(),
  session_recordings: z.boolean().optional(),
  ab_testing: z.boolean().optional(),
  product_analytics: z.boolean().optional(),
  self_hosted: z.boolean().optional(),
  open_source: z.boolean().optional(),
  revenue_tracking: z.boolean().optional(),
});

const toolVariantSchema = z.object({
  id: z.string(),
  name: z.string(),
  deployment: z.enum(['cloud', 'self-hosted']),
  website: z.string().url(),
  summary: z.string(),
  features: featuresSchema.partial().optional(),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tools' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    category: z.string(),
    tagline: z.string(),
    seoTitle: z.string().max(60).optional(),
    seoDescription: z.string().min(140).max(160).optional(),
    /** Tool ids to link when this profile has no comparison pages yet. */
    fallbackRelated: z.array(z.string()).default([]),
    alsoConsider: z
      .array(
        z.object({
          toolId: z.string(),
          note: z.string(),
          compareHref: z.string().optional(),
          compareLabel: z.string().optional(),
        }),
      )
      .default([]),
    relatedLinks: z
      .array(
        z.object({
          href: z.string(),
          label: z.string(),
        }),
      )
      .default([]),
    website: z.string().url(),
    brandColor: z.string(),
    logo: z.string().optional(),
    affiliate: affiliateSchema,
    pricing: pricingSchema,
    features: featuresSchema,
    variants: z.array(toolVariantSchema).default([]),
  }),
});

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const editorialNoteSchema = z.object({
  title: z.string(),
  content: z.string(),
});

const relatedLinkSchema = z.object({
  href: z.string(),
  label: z.string(),
});

const alsoConsiderSchema = z.object({
  toolId: z.string(),
  note: z.string(),
  compareHref: z.string().optional(),
  compareLabel: z.string().optional(),
});

const comparisons = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/comparisons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seoTitle: z.string().max(60).optional(),
    seoDescription: z.string().min(140).max(160).optional(),
    tools: z.array(z.string()).length(2),
    category: z.string(),
    winner: z.string().nullable().optional(),
    verdict: z.string(),
    quickAnswer: z.string(),
    bottomLine: z.string(),
    faq: z.array(faqSchema).default([]),
    editorialNotes: z.array(editorialNoteSchema).default([]),
    /** Optional markdown note rendered immediately after the verdict. */
    afterVerdict: z.string().optional(),
    alsoConsider: z.array(alsoConsiderSchema).default([]),
    relatedLinks: z.array(relatedLinkSchema).default([]),
  }),
});

const benchmarkRunStatSchema = z.object({
  mean: z.number(),
  min: z.number(),
  max: z.number(),
});

const benchmarkMetricsSchema = z.object({
  transferSizeBytes: z.number().nullable().optional(),
  decodedBodySizeBytes: z.number().nullable().optional(),
  mainThreadBlockingMs: z.number().nullable().optional(),
  pageLoadMs: z.number().nullable().optional(),
  scriptLoadMs: z.number().nullable().optional(),
  lighthouseScoreImpact: z.number().nullable().optional(),
});

const benchmarkRunStatsSchema = z.object({
  runs: z.number(),
  transferSizeBytes: benchmarkRunStatSchema.optional(),
  decodedBodySizeBytes: benchmarkRunStatSchema.optional(),
  mainThreadBlockingMs: benchmarkRunStatSchema.optional(),
  pageLoadMs: benchmarkRunStatSchema.optional(),
  scriptLoadMs: benchmarkRunStatSchema.optional(),
});

const benchmarkBaselineSchema = z.object({
  pageLoadMs: z.number().nullable().optional(),
  mainThreadBlockingMs: z.number().nullable().optional(),
  runStats: benchmarkRunStatsSchema.nullable().optional(),
});

const benchmarkOverheadSchema = z.object({
  pageLoadMs: z.number().nullable().optional(),
  mainThreadBlockingMs: z.number().nullable().optional(),
  runStats: benchmarkRunStatsSchema.nullable().optional(),
});

const benchmarkInstallSchema = z.object({
  loading: z.enum(['async', 'defer', 'blocking', 'module']),
  renderBlocking: z.boolean(),
});

const benchmarks = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/benchmarks' }),
  schema: z.object({
    tool: z.string(),
    testDate: z.string(),
    slug: z.string(),
    title: z.string(),
    seoDescription: z.string().min(140).max(160).optional(),
    status: z.enum(['pending', 'recorded']),
    environment: z.object({
      connection: z.string(),
      device: z.string(),
      runs: z.number().optional(),
    }),
    baseline: benchmarkBaselineSchema.nullable().optional(),
    overhead: benchmarkOverheadSchema.nullable().optional(),
    install: benchmarkInstallSchema.nullable().optional(),
    metrics: benchmarkMetricsSchema,
    runStats: benchmarkRunStatsSchema.nullable().optional(),
    methodology: z.string().optional(),
    rawResultsUrl: z.string().url().nullable().optional(),
  }),
});

const reviewDimensionSchema = z.enum([
  'privacy-compliance',
  'analytics-scope',
  'product-capabilities',
  'revenue-attribution',
  'integrations',
  'deployment',
  'ux-reliability',
  'other',
]);

const toolReviewFigureSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

const toolReviewSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  dimension: reviewDimensionSchema,
  content: z.string(),
  figures: z.array(toolReviewFigureSchema).default([]),
});

const toolReviewSourceSchema = z.object({
  label: z.string(),
  url: z.string().url(),
  checkedOn: z.string(),
});

const toolReviews = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tool-reviews' }),
  schema: z.object({
    tool: z.string(),
    reviewScope: z.string().optional(),
    reviewStatus: z.enum(['draft', 'reviewed', 'verified']),
    quickAnswer: z.string(),
    bestFor: z.array(z.string()),
    notFor: z.array(z.string()),
    sections: z.array(toolReviewSectionSchema),
    setupNotes: z.string(),
    setupFigures: z.array(toolReviewFigureSchema).default([]),
    benchmarkNotes: z.string().optional(),
    benchmarkFigures: z.array(toolReviewFigureSchema).default([]),
    pricingNotes: z.string(),
    /** Optional short pricing copy for comparison pages. Tool profiles still use pricingNotes. */
    pricingSummary: z.string().optional(),
    limitations: z.array(z.string()),
    faq: z.array(faqSchema),
    sources: z.array(toolReviewSourceSchema),
  }),
});

const guideSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  /** When false, the section is omitted from On this page. Default true. */
  inToc: z.boolean().optional(),
});

const toolShortlistItemSchema = z.object({
  toolId: z.string(),
  bestFor: z.string(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    seoTitle: z.string().max(70).optional(),
    category: z.string(),
    /** Public path to featured/hero image (also used on /learn/ cards and og:image). */
    featuredImage: z.string().optional(),
    /** Accessible description for featuredImage. Required in practice whenever a unique illustration is used. */
    featuredImageAlt: z.string().optional(),
    /** Optional social-card image (JPG/PNG). Falls back to featuredImage for og:image. */
    ogImage: z.string().optional(),
    /** One or two plain sentences under the H1. */
    answerUnderTitle: z.string().optional(),
    quickAnswer: z.string().optional(),
    faq: z.array(faqSchema).default([]),
    keyTakeaways: z.array(z.string()).default([]),
    heroCta: z
      .object({
        toolId: z.string(),
        headline: z.string().optional(),
        note: z.string().optional(),
        label: z.string().optional(),
        afterSection: z.string().optional(),
      })
      .optional(),
    relatedComparisons: z.array(z.string()).default([]),
    relatedTools: z.array(z.string()).default([]),
    relatedLinks: z.array(relatedLinkSchema).default([]),
    toolShortlist: z.array(toolShortlistItemSchema).default([]),
    toolShortlistHeading: z.string().optional(),
    sections: z.array(guideSectionSchema).min(1),
  }),
});

const learnSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  /** When false, the section is omitted from On this page. Default true. */
  inToc: z.boolean().optional(),
});

const learn = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/learn' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    /** Optional document title; falls back to title when omitted. */
    seoTitle: z.string().max(70).optional(),
    /** Short direct-answer paragraph shown immediately under the H1. */
    answerUnderTitle: z.string().optional(),
    /** ISO date (YYYY-MM-DD) used for listing sort and byline. */
    publishedOn: z.string(),
    category: z.string(),
    status: z.enum(['draft', 'published']).default('published'),
    /** Public path to featured/hero image (also used for og:image when set). */
    featuredImage: z.string().optional(),
    /** Accessible description for featuredImage. Required in practice whenever a unique illustration is used. */
    featuredImageAlt: z.string().optional(),
    /** Optional social-card image (JPG/PNG). Falls back to featuredImage for og:image. */
    ogImage: z.string().optional(),
    quickAnswer: z.string().optional(),
    faq: z.array(faqSchema).default([]),
    /** Benchmark content ids (filename without .json) for live matrix tables. */
    relatedBenchmarks: z.array(z.string()).default([]),
    relatedComparisons: z.array(z.string()).default([]),
    relatedTools: z.array(z.string()).default([]),
    relatedGuides: z.array(z.string()).default([]),
    relatedLinks: z.array(relatedLinkSchema).default([]),
    toolShortlist: z.array(toolShortlistItemSchema).default([]),
    /** Heading for the tool shortlist block. Defaults to "Tools to consider". */
    toolShortlistHeading: z.string().optional(),
    alsoConsider: z.array(alsoConsiderSchema).default([]),
    /** 3–5 short facts rendered as bullets inside `#quick-answer` (not a second box). */
    keyTakeaways: z.array(z.string()).default([]),
    /** Optional pick card pointing at a directory tool. */
    heroCta: z
      .object({
        toolId: z.string(),
        headline: z.string().optional(),
        note: z.string().optional(),
        label: z.string().optional(),
        /** Place the pick card after this section id instead of after the summary. */
        afterSection: z.string().optional(),
      })
      .optional(),
    sections: z.array(learnSectionSchema).min(1),
  }),
});

export const collections = { tools, comparisons, benchmarks, toolReviews, guides, learn };
