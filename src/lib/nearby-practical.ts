import practical from '../data/nearby-practical.json';

export type NearbySlug = keyof typeof practical;

export function practicalFaqs(slug: NearbySlug) {
  const guide = practical[slug];
  return [guide.faq, guide.secondFaq];
}
