import Settings from '../models/Settings.js';
import { CATEGORY_IDS } from '../config/categories.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { bilingual, number, oneOf, phone, str } from '../utils/validate.js';

async function loadSettings() {
  return (
    (await Settings.findOne({ key: 'main' })) ||
    (await Settings.findOneAndUpdate({ key: 'main' }, { $setOnInsert: { key: 'main' } }, { upsert: true, new: true }))
  );
}

// GET /api/settings (public)
export const getSettings = asyncHandler(async (req, res) => {
  res.json(await loadSettings());
});

const link = (value, field) => {
  const text = str(value, { field, max: 300 });
  if (text && !/^https?:\/\//i.test(text)) {
    throw new AppError(400, 'VALIDATION_ERROR', `${field} must start with https://`, { field });
  }
  return text;
};

// PUT /api/settings (admin)
export const updateSettings = asyncHandler(async (req, res) => {
  const body = req.body || {};
  const social = body.social || {};

  const stats = (Array.isArray(body.stats) ? body.stats : []).slice(0, 6).map((item, i) => ({
    value: number(item?.value, { field: `stats.${i}.value`, min: 0, max: 10_000_000 }),
    label: bilingual(item?.label, { field: `stats.${i}.label`, max: 60, required: 'both' }),
  }));

  const categoryPrices = (Array.isArray(body.categoryPrices) ? body.categoryPrices : [])
    .slice(0, CATEGORY_IDS.length)
    .map((item, i) => ({
      categoryId: oneOf(item?.categoryId, CATEGORY_IDS, `categoryPrices.${i}.categoryId`),
      text: bilingual(item?.text, { field: `categoryPrices.${i}.text`, max: 100 }),
    }));

  const settings = await Settings.findOneAndUpdate(
    { key: 'main' },
    {
      phone: phone(body.phone, 'phone'),
      whatsapp: phone(body.whatsapp, 'whatsapp').replace(/^\+/, ''),
      address: bilingual(body.address, { field: 'address', max: 200, required: 'both' }),
      mapsUrl: link(body.mapsUrl, 'mapsUrl'),
      hours: bilingual(body.hours, { field: 'hours', max: 120, required: 'both' }),
      social: {
        instagram: link(social.instagram, 'social.instagram'),
        facebook: link(social.facebook, 'social.facebook'),
        x: link(social.x, 'social.x'),
      },
      stats,
      categoryPrices,
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
  res.json(settings);
});
