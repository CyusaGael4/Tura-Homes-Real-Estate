export const LOCAL_PHOTOS = [
  '/images/estate-lawn.jpg',
  '/images/green-bungalow.jpg',
  '/images/villa-cream.jpg',
  '/images/mansion-kigali.jpg',
  '/images/house-modern.jpg',
  '/images/garden-bungalow.jpg',
  '/images/luxury-villa.jpg',
  '/images/interior-lounge.jpg',
  '/images/hero-estate.jpg',
]

export const PROPERTY_CATEGORIES = ['Buy', 'Rent', 'Sell', 'Invest']

export const PROPERTY_TYPES = ['Apartment', 'House', 'Villa', 'Commercial', 'Land']

export function formatRWF(value, currency = 'RWF') {
  const num = Number(value)
  if (!Number.isFinite(num)) return 'Price on request'
  return `${currency.toUpperCase()} ${num.toLocaleString('en-US')}`
}

export function formatArea(value) {
  if (!value) return null
  return `${Number(value).toLocaleString('en-US')} sqft`
}

export function formatCategoryLabel(category) {
  const normalised = String(category ?? '').trim().toLowerCase()
  if (normalised === 'buy' || normalised === 'sell') return 'For sale'
  if (normalised === 'rent') return 'For rent'
  if (normalised === 'invest') return 'For investment'
  return category || 'For sale'
}

export function withDistributedPhotos(items, exclude = []) {
  return items.map((item, index) => {
    if (item.image) return item
    const slot = index % LOCAL_PHOTOS.length
    return { ...item, image: LOCAL_PHOTOS[slot] }
  })
}

export function normalizeProperty() {
  return {}
}
