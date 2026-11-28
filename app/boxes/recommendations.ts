export type ProductIcon = 'cleanser' | 'moisturizer' | 'serum' | 'sunscreen' | 'treatment'

export type BoxRecommendation = {
  title: string
  skinType: string
  description: string
  bestFor: string
  routine: { time: string; steps: string[] }[]
  products: { category: string; name: string; benefit: string; icon: ProductIcon }[]
}

export const boxRecommendations = {
  'dry-skin': {
    title: 'Dry Skin Comfort Box',
    skinType: 'Dry skin',
    description: 'A simple, moisture-first routine to leave dry-feeling skin comfortable and cared for.',
    bestFor: 'Skin that often feels tight, rough, or in need of extra moisture.',
    routine: [
      { time: 'Morning', steps: ['Gentle cleanse or rinse', 'Apply a nourishing moisturizer', 'Finish with broad-spectrum sunscreen'] },
      { time: 'Evening', steps: ['Cleanse gently', 'Apply a richer moisturizer to slightly damp skin'] },
    ],
    products: [
      { category: 'Cleanser', name: 'Cream-to-milk cleanser', benefit: 'Cleanses without leaving skin feeling stripped.', icon: 'cleanser' },
      { category: 'Moisturizer', name: 'Ceramide comfort cream', benefit: 'Helps support the skin barrier and hold onto moisture.', icon: 'moisturizer' },
      { category: 'Sun protection', name: 'Daily SPF 30+ moisturizer', benefit: 'Adds daytime sun protection without skipping hydration.', icon: 'sunscreen' },
    ],
  },
  'oily-skin': {
    title: 'Fresh Balance Box',
    skinType: 'Oily skin',
    description: 'A lightweight routine focused on comfortable cleansing, balanced hydration, and daily sun care.',
    bestFor: 'Skin that tends to look shiny or feel oily through the day.',
    routine: [
      { time: 'Morning', steps: ['Use a gentle gel cleanser', 'Apply a light, non-comedogenic moisturizer', 'Finish with broad-spectrum sunscreen'] },
      { time: 'Evening', steps: ['Cleanse to remove sunscreen and daily buildup', 'Apply a light moisturizer'] },
    ],
    products: [
      { category: 'Cleanser', name: 'Gentle foaming gel cleanser', benefit: 'Lifts daily oil and residue without a harsh, squeaky finish.', icon: 'cleanser' },
      { category: 'Serum', name: 'Niacinamide balancing serum', benefit: 'A lightweight option for a simple, even-feeling routine.', icon: 'serum' },
      { category: 'Sun protection', name: 'Lightweight SPF 30+ fluid', benefit: 'Daily broad-spectrum protection in a lighter texture.', icon: 'sunscreen' },
    ],
  },
  combination: {
    title: 'Balanced Skin Box',
    skinType: 'Combination skin',
    description: 'Flexible daily essentials that keep the routine light while caring for areas that feel dry.',
    bestFor: 'Skin with a mix of oilier areas and patches that can feel dry or tight.',
    routine: [
      { time: 'Morning', steps: ['Cleanse gently', 'Use a light moisturizer, adding more to dry areas', 'Finish with broad-spectrum sunscreen'] },
      { time: 'Evening', steps: ['Cleanse away the day', 'Moisturize based on how each area feels'] },
    ],
    products: [
      { category: 'Cleanser', name: 'pH-balanced gel cleanser', benefit: 'A gentle everyday cleanse for changing skin needs.', icon: 'cleanser' },
      { category: 'Moisturizer', name: 'Lightweight balancing lotion', benefit: 'Comfortable daily hydration that is easy to layer.', icon: 'moisturizer' },
      { category: 'Sun protection', name: 'Everyday SPF 30+ fluid', benefit: 'Broad-spectrum protection in a wearable daily texture.', icon: 'sunscreen' },
    ],
  },
  'sensitive-skin': {
    title: 'Gentle Skin Box',
    skinType: 'Sensitive skin',
    description: 'A pared-back routine with gentle, fragrance-free product ideas and fewer steps.',
    bestFor: 'Skin that is easily irritated or prefers simple, fragrance-free care.',
    routine: [
      { time: 'Morning', steps: ['Rinse or use a gentle cleanser', 'Apply a fragrance-free moisturizer', 'Use a sunscreen your skin tolerates'] },
      { time: 'Evening', steps: ['Cleanse gently', 'Apply a simple barrier-supporting moisturizer'] },
    ],
    products: [
      { category: 'Cleanser', name: 'Fragrance-free gentle cleanser', benefit: 'A minimal cleanse without added fragrance.', icon: 'cleanser' },
      { category: 'Moisturizer', name: 'Barrier-support moisturizer', benefit: 'A simple, comforting layer for easily unsettled skin.', icon: 'moisturizer' },
      { category: 'Sun protection', name: 'Sensitive-skin SPF 30+', benefit: 'Daily sun protection; choose a formula you already tolerate.', icon: 'sunscreen' },
    ],
  },
  'glow-care': {
    title: 'Glow & Care Box',
    skinType: 'Glow & care',
    description: 'A bright, balanced routine built around hydration, gentle radiance, and daily sun protection.',
    bestFor: 'Anyone looking for a simple routine that supports a fresh, radiant-looking complexion.',
    routine: [
      { time: 'Morning', steps: ['Cleanse gently', 'Apply a hydrating or antioxidant serum', 'Finish with broad-spectrum sunscreen'] },
      { time: 'Evening', steps: ['Remove sunscreen and cleanse', 'Apply a hydrating serum', 'Moisturize'] },
    ],
    products: [
      { category: 'Cleanser', name: 'Daily gentle cleanser', benefit: 'A reliable first step that leaves skin comfortable.', icon: 'cleanser' },
      { category: 'Serum', name: 'Vitamin C brightening serum', benefit: 'An optional morning serum for a more radiant-looking routine.', icon: 'serum' },
      { category: 'Sun protection', name: 'Broad-spectrum SPF 30+', benefit: 'An essential daytime step to help protect skin from UV exposure.', icon: 'sunscreen' },
    ],
  },
} satisfies Record<string, BoxRecommendation>

export type BoxSlug = keyof typeof boxRecommendations
