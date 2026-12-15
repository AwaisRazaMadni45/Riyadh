
const IMAGE_FILES = {
  heroWaveMajlis: '/images/hero-majlis-curtains.jpg',
  majlisHero: '/images/arabic-majlis.jpg',
  blackoutVelvet: '/images/blackout-velvet-curtains.jpg',
  sheerChiffon: '/images/sheer-chiffon-curtains.jpg',
  rollerBlinds: '/images/roller-blinds.jpg',
  modernLShape: '/images/modern-l-shape-sofa.jpg',
  upholsteryCraft: '/images/sofa-upholstery.jpg',
};

export const IMAGES = {
  heroMain: IMAGE_FILES.heroWaveMajlis,
  aboutWorkshop: IMAGE_FILES.upholsteryCraft,
  preFooterBackdrop: IMAGE_FILES.blackoutVelvet,

  'cat-blackout-velvet': IMAGE_FILES.blackoutVelvet,
  'cat-sheer-chiffon': IMAGE_FILES.sheerChiffon,
  'cat-roller-automatic': IMAGE_FILES.rollerBlinds,
  'cat-arabic-majlis': IMAGE_FILES.majlisHero,
  'cat-modern-lshape': IMAGE_FILES.modernLShape,
  'cat-sofa-upholstery': IMAGE_FILES.upholsteryCraft,

  'prod-bv-1': IMAGE_FILES.blackoutVelvet,
  'prod-bv-2': IMAGE_FILES.heroWaveMajlis,
  'prod-sc-1': IMAGE_FILES.sheerChiffon,
  'prod-sc-2': IMAGE_FILES.heroWaveMajlis,
  'prod-ra-1': IMAGE_FILES.rollerBlinds,
  'prod-ra-2': IMAGE_FILES.modernLShape,
  'prod-am-1': IMAGE_FILES.majlisHero,
  'prod-am-2': IMAGE_FILES.upholsteryCraft,
  'prod-ml-1': IMAGE_FILES.modernLShape,
  'prod-ml-2': IMAGE_FILES.rollerBlinds,
  'prod-su-1': IMAGE_FILES.upholsteryCraft,
  'prod-su-2': IMAGE_FILES.modernLShape,

  'gal-1': IMAGE_FILES.majlisHero,
  'gal-2': IMAGE_FILES.blackoutVelvet,
  'gal-3': IMAGE_FILES.modernLShape,
  'gal-4': IMAGE_FILES.sheerChiffon,
  'gal-5': IMAGE_FILES.rollerBlinds,
  'gal-6': IMAGE_FILES.upholsteryCraft,
};

export function getImage(key) {
  return IMAGES[key] ?? IMAGE_FILES.heroWaveMajlis;
}
