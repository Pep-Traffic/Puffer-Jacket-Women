// Product URLs that existed before the catalogue was rebuilt. Search Console
// still lists them as 404s. Each one now opens the closest current product,
// and its canonical link points to that product.
export const legacyProductSlugs: Record<string, string> = {
  "quilted-puffer-parka": "burgundy-diamond-longline-coat",
  "long-puffer-coat": "burgundy-diamond-longline-coat",
  "hooded-puffer-jacket": "sage-green-hooded-puffer-jacket",
  "belted-puffer-jacket": "classic-matte-black-puffer-jacket",
  "quilted-puffer-vest": "navy-quilted-puffer-vest",
  "hooded-puffer-vest": "plum-quilted-puffer-vest",
  "cropped-puffer-vest": "teal-chevron-puffer-vest",
  "quilted-baseball-cap": "black-quilted-baseball-cap",
  "ribbed-knit-beanie": "oatmeal-ribbed-beanie",
};

export function resolveProductSlug(slug: string): string {
  return legacyProductSlugs[slug] ?? slug;
}
