// The abyss. Layer 0 sits at the rim (easiest); layer 7 is the deepest (hardest).
// To open a layer, add a course object to its `courses` array. Nothing else needs to change.
// Layers with no courses show "Coming soon" on the Courses page.
// `depth` is shown after the layer number, e.g. 'Depth 120 m' renders as "Layer 0 · Depth 120 m".

// Shown on the home page as "layers open".
export const OPEN_LAYER_COUNT = 0

export const layers = [
  {
    number: 0,
    slug: 'the-rim',
    name: 'The Rim',
    depth: 'Depth',
    difficulty: 0,
    courses: [
      {
        slug: 'basic-ai-concepts',
        title: 'Basic AI Concepts',
        description: 'Description',
        xpReward: 100,
        sections: [
          {
            id: 'section-1',
            title: 'Section 1: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: Basic AI Concepts, section 1',
          },
          {
            id: 'section-2',
            title: 'Section 2: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: Basic AI Concepts, section 2',
          },
          {
            id: 'section-3',
            title: 'Section 3: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: Basic AI Concepts, section 3',
          },
        ],
        examples: [
          {
            title: 'Example 1: Title',
            description: 'Description',
            imageLabel: 'PIXEL ART: Basic AI Concepts, example 1',
            code: '# Code',
          },
          {
            title: 'Example 2: Title',
            description: 'Description',
            imageLabel: 'PIXEL ART: Basic AI Concepts, example 2',
          },
        ],
      },
    ],
  },
  {
    number: 1,
    slug: 'mossy-hollow',
    name: 'Mossy Hollow',
    depth: 'Depth',
    difficulty: 1,
    courses: [
      {
        slug: 'ai-techniques',
        title: 'AI Techniques',
        description: 'Description',
        xpReward: 150,
        sections: [
          {
            id: 'section-1',
            title: 'Section 1: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: AI Techniques, section 1',
          },
          {
            id: 'section-2',
            title: 'Section 2: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: AI Techniques, section 2',
          },
          {
            id: 'section-3',
            title: 'Section 3: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: AI Techniques, section 3',
          },
        ],
        examples: [
          {
            title: 'Example 1: Title',
            description: 'Description',
            imageLabel: 'PIXEL ART: AI Techniques, example 1',
            code: '# Code',
          },
          {
            title: 'Example 2: Title',
            description: 'Description',
            imageLabel: 'PIXEL ART: AI Techniques, example 2',
          },
        ],
      },
    ],
  },
  {
    number: 2,
    slug: 'rootwood-depths',
    name: 'Rootwood Depths',
    depth: 'Depth',
    difficulty: 2,
    courses: [
      {
        slug: 'ethical-ai-usage',
        title: 'Ethical AI Usage',
        description: 'Description',
        xpReward: 100,
        sections: [
          {
            id: 'section-1',
            title: 'Section 1: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: Ethical AI Usage, section 1',
          },
          {
            id: 'section-2',
            title: 'Section 2: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: Ethical AI Usage, section 2',
          },
          {
            id: 'section-3',
            title: 'Section 3: Title',
            body: 'Body text',
            artLabel: 'PIXEL ART: Ethical AI Usage, section 3',
          },
        ],
        examples: [
          {
            title: 'Example 1: Title',
            description: 'Description',
            imageLabel: 'PIXEL ART: Ethical AI Usage, example 1',
          },
          {
            title: 'Example 2: Title',
            description: 'Description',
            imageLabel: 'PIXEL ART: Ethical AI Usage, example 2',
            code: '# Code',
          },
        ],
      },
    ],
  },
  { number: 3, slug: 'misty-fault', name: 'Misty Fault', depth: 'Depth', difficulty: 3, courses: [] },
  { number: 4, slug: 'ember-caverns', name: 'Ember Caverns', depth: 'Depth', difficulty: 4, courses: [] },
  { number: 5, slug: 'drowned-halls', name: 'Drowned Halls', depth: 'Depth', difficulty: 5, courses: [] },
  { number: 6, slug: 'hollow-sanctum', name: 'Hollow Sanctum', depth: 'Depth', difficulty: 6, courses: [] },
  {
    number: 7,
    slug: 'the-final-depth',
    name: 'The Final Depth',
    depth: 'Depth',
    difficulty: 7,
    final: true,
    courses: [],
  },
]

export const MAX_DIFFICULTY = 7

export const courses = layers.flatMap((layer) =>
  layer.courses.map((course) => ({ ...course, layerNumber: layer.number, layerName: layer.name }))
)

// Finds a course by slug, or a layer by its own slug (sealed layers have no course).
export function findBySlug(slug) {
  for (const layer of layers) {
    const course = layer.courses.find((c) => c.slug === slug)
    if (course) return { layer, course }
    if (layer.slug === slug) return { layer, course: null }
  }
  return null
}

// One card per course, paired with its layer. Layers without courses get no card.
export function getLayerCards(list = layers) {
  return list.flatMap((layer) => layer.courses.map((course) => ({ layer, course })))
}
