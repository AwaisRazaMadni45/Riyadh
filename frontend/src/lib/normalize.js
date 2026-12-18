const pair = (value = {}) => ({ ar: value.ar || '', en: value.en || '' });

// Shows the other language when one is missing, so a card is never blank.
const filled = (value = {}) => ({
  ar: value.ar || value.en || '',
  en: value.en || value.ar || '',
});

export function normalizeProduct(product) {
  const images = Array.isArray(product.images) ? product.images : [];
  return {
    id: product._id,
    categoryId: product.categoryId,
    title: { ...filled(product.title), ur: product.title?.ur || '' },
    description: { ...filled(product.description), ur: product.description?.ur || '' },
    fabric: filled(product.fabric),
    priceText: filled(product.priceText),
    leadTime: filled(product.leadTime),
    images,
    imageCaptions: Array.isArray(product.imageCaptions) ? product.imageCaptions : [],
    image: images[0] || '',
    featured: Boolean(product.isFeatured),
  };
}

export function normalizeWork(photo) {
  return {
    id: photo._id,
    categoryId: photo.categoryId,
    title: filled(photo.caption),
    description: pair(),
    location: pair(),
    fabricNote: pair(),
    image: photo.image,
  };
}

export function normalizeReview(review) {
  return {
    id: review._id,
    clientName: filled(review.name),
    district: filled(review.location),
    service: pair(),
    comment: filled(review.text),
    rating: review.rating,
  };
}
