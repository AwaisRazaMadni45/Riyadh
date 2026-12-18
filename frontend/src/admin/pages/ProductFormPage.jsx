import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '../../data/catalog';
import { adminApi } from '../api';
import { useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import { ImageUploader, useUploadSession } from '../ImageUploader';
import { Button, Card, Checkbox, LoadError, PageHeader, SelectField, Spinner, TextField, useFetch } from '../ui';

const SERVER_FIELDS = {
  categoryId: 'categoryId',
  'title.ar': 'titleAr',
  'title.en': 'titleEn',
  'title.ur': 'titleUr',
  'description.ar': 'descAr',
  'description.en': 'descEn',
  'description.ur': 'descUr',
  'fabric.ar': 'fabricAr',
  'fabric.en': 'fabricEn',
  'priceText.ar': 'priceAr',
  'priceText.en': 'priceEn',
  'leadTime.ar': 'leadAr',
  'leadTime.en': 'leadEn',
  images: 'images',
};

// One row per photo in "each photo is its own product" mode.
const EMPTY_ROW = {
  categoryId: '',
  titleAr: '',
  titleEn: '',
  titleUr: '',
  descAr: '',
  descEn: '',
  descUr: '',
  fabricAr: '',
  fabricEn: '',
  priceAr: '',
  priceEn: '',
  leadAr: '',
  leadEn: '',
};
const DETAIL_FIELDS = [
  'categoryId',
  'descAr',
  'descEn',
  'descUr',
  'fabricAr',
  'fabricEn',
  'priceAr',
  'priceEn',
  'leadAr',
  'leadEn',
];
const BULK_MAX = 20;

function toForm(product) {
  return {
    categoryId: product?.categoryId || CATEGORIES[0].id,
    titleAr: product?.title?.ar || '',
    titleEn: product?.title?.en || '',
    titleUr: product?.title?.ur || '',
    descAr: product?.description?.ar || '',
    descEn: product?.description?.en || '',
    descUr: product?.description?.ur || '',
    fabricAr: product?.fabric?.ar || '',
    fabricEn: product?.fabric?.en || '',
    priceAr: product?.priceText?.ar || '',
    priceEn: product?.priceText?.en || '',
    leadAr: product?.leadTime?.ar || '',
    leadEn: product?.leadTime?.en || '',
    images: product?.images || [],
    imageCaptions: product?.imageCaptions || [],
    isFeatured: product?.isFeatured || false,
    isActive: product?.isActive !== false,
  };
}

function ProductForm({ product }) {
  const { t, lang, errorText } = useAdminI18n();
  const { navigate, toast, handleError } = useAdmin();
  const [form, setForm] = useState(() => toForm(product));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const session = useUploadSession();

  // New products: "separate" = every photo becomes its own product (like the
  // Gallery); "single" = one product that holds several photos.
  const [mode, setMode] = useState('separate');
  const isBulk = !product && mode === 'separate';
  const [rows, setRows] = useState({});
  const [openRows, setOpenRows] = useState({});

  const rowOf = (url) => ({ ...EMPTY_ROW, ...(rows[url] || {}) });
  const setRow = (url, field) => (event) => {
    const value = event.target.value;
    setRows((r) => ({ ...r, [url]: { ...EMPTY_ROW, ...(r[url] || {}), [field]: value } }));
  };
  const copyFirstName = () => {
    const first = rowOf(form.images[0]);
    setRows((r) =>
      Object.fromEntries(
        form.images.map((url) => [
          url,
          { ...EMPTY_ROW, ...(r[url] || {}), titleAr: first.titleAr, titleEn: first.titleEn, titleUr: first.titleUr },
        ])
      )
    );
  };
  const copyDetailsToAll = (fromUrl) => {
    const source = { ...rowOf(fromUrl), categoryId: rowOf(fromUrl).categoryId || form.categoryId };
    setRows((r) =>
      Object.fromEntries(
        form.images.map((url) => [
          url,
          {
            ...EMPTY_ROW,
            ...(r[url] || {}),
            ...Object.fromEntries(DETAIL_FIELDS.map((key) => [key, source[key]])),
          },
        ])
      )
    );
    toast(t('prod.detailsCopied'));
  };
  const removeImage = (url) => {
    setForm((f) => ({ ...f, images: f.images.filter((u) => u !== url) }));
    setRows((r) => {
      const next = { ...r };
      delete next[url];
      return next;
    });
    setErrors({});
    session.onRemoved(url);
  };
  const moveImage = (index, delta) => {
    setForm((f) => {
      const to = index + delta;
      if (to < 0 || to >= f.images.length) return f;
      const next = [...f.images];
      [next[index], next[to]] = [next[to], next[index]];
      return { ...f, images: next };
    });
    setErrors({});
  };
  const changeMode = (next) => {
    setMode(next);
    if (next === 'single') setForm((f) => ({ ...f, images: f.images.slice(0, 8) }));
    setErrors({});
  };

  const set = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));
  const setFlag = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.checked }));

  const validate = () => {
    const next = {};
    if (!form.categoryId) next.categoryId = t('required');
    if (isBulk) {
      form.images.forEach((url, index) => {
        if (!rowOf(url).titleAr.trim()) next[`ar${index}`] = t('required');
        if (!rowOf(url).titleEn.trim()) next[`en${index}`] = t('required');
      });
    } else {
      if (!form.titleAr.trim()) next.titleAr = t('required');
      if (!form.titleEn.trim()) next.titleEn = t('required');
    }
    if (form.images.length === 0) next.images = t('f.needImage');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (!validate()) {
      toast(t('f.fixErrors'), 'error');
      return;
    }
    setBusy(true);

    if (isBulk) {
      try {
        await adminApi('/api/products/bulk', {
          method: 'POST',
          body: {
            items: form.images.map((url) => {
              const r = rowOf(url);
              return {
                categoryId: r.categoryId || form.categoryId,
                title: { ar: r.titleAr, en: r.titleEn, ur: r.titleUr },
                description: { ar: r.descAr, en: r.descEn, ur: r.descUr },
                fabric: { ar: r.fabricAr, en: r.fabricEn },
                priceText: { ar: r.priceAr, en: r.priceEn },
                leadTime: { ar: r.leadAr, en: r.leadEn },
                images: [url],
                imageCaptions: [{ ar: '', en: '' }],
                isFeatured: form.isFeatured,
                isActive: form.isActive,
              };
            }),
          },
        });
        session.markSaved();
        window.dispatchEvent(new Event('site-data:refresh'));
        toast(t('prod.addedMany', { n: form.images.length }));
        navigate('/admin/products');
      } catch (error) {
        handleError(error);
        setBusy(false);
      }
      return;
    }

    const body = {
      categoryId: form.categoryId,
      title: { ar: form.titleAr, en: form.titleEn, ur: form.titleUr },
      description: { ar: form.descAr, en: form.descEn, ur: form.descUr },
      fabric: { ar: form.fabricAr, en: form.fabricEn },
      priceText: { ar: form.priceAr, en: form.priceEn },
      leadTime: { ar: form.leadAr, en: form.leadEn },
      images: form.images,
      imageCaptions: form.images.map((_, index) => form.imageCaptions[index] || { ar: '', en: '' }),
      isFeatured: form.isFeatured,
      isActive: form.isActive,
    };
    try {
      await adminApi(product ? `/api/products/${product._id}` : '/api/products', {
        method: product ? 'PUT' : 'POST',
        body,
      });
      session.markSaved();
      window.dispatchEvent(new Event('site-data:refresh'));
      toast(t('saved'));
      navigate('/admin/products');
    } catch (error) {
      const mapped = SERVER_FIELDS[error.details?.field];
      if (error.code === 'VALIDATION_ERROR' && mapped) {
        setErrors({ [mapped]: t('invalid') });
        toast(errorText(error), 'error');
      } else {
        handleError(error);
      }
      setBusy(false);
    }
  };

  const categoryOptions = CATEGORIES.map((c) => (
    <option key={c.id} value={c.id}>
      {c.title[lang]}
    </option>
  ));

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <PageHeader title={product ? t('prod.editTitle') : t('prod.newTitle')}>
        <Button variant="ghost" onClick={() => navigate('/admin/products')}>
          {t('back')}
        </Button>
      </PageHeader>

      {!product && (
        <Card className="space-y-3">
          <div role="group" className="grid sm:grid-cols-2 gap-3">
            {[
              ['separate', t('prod.modeSeparate'), t('prod.modeSeparateHint')],
              ['single', t('prod.modeSingle'), t('prod.modeSingleHint')],
            ].map(([id, label, hint]) => (
              <button
                key={id}
                type="button"
                onClick={() => changeMode(id)}
                aria-pressed={mode === id}
                className={`text-start rounded-xl border-2 p-4 space-y-1 cursor-pointer transition-colors ${
                  mode === id ? 'border-[#C5A059] bg-[#FAF8F5]' : 'border-[#1A1816]/10 bg-white hover:border-[#C5A059]/60'
                }`}
              >
                <span className="block font-extrabold text-sm">{label}</span>
                <span className="block text-xs text-[#6B645C] leading-[1.9]">{hint}</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      <Card className="space-y-4">
        <SelectField
          label={isBulk ? t('prod.defaultCategory') : t('f.category')}
          value={form.categoryId}
          onChange={set('categoryId')}
          error={errors.categoryId}
        >
          {categoryOptions}
        </SelectField>
        {isBulk && <p className="text-xs text-[#6B645C] leading-[1.9]">{t('prod.categoryDefaultHint')}</p>}

        {!isBulk && (
          <>
            <div className="grid sm:grid-cols-2 gap-4">
              <TextField label={t('f.titleAr')} value={form.titleAr} onChange={set('titleAr')} maxLength={120} error={errors.titleAr} dirOverride="rtl" />
              <TextField label={t('f.titleEn')} value={form.titleEn} onChange={set('titleEn')} maxLength={120} error={errors.titleEn} dirOverride="ltr" />
            </div>
            <TextField label={t('f.titleUr')} optional value={form.titleUr} onChange={set('titleUr')} maxLength={120} error={errors.titleUr} dirOverride="rtl" />
          </>
        )}
      </Card>

      {!isBulk && (
        <Card className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <TextField label={t('f.descAr')} optional multiline rows={4} value={form.descAr} onChange={set('descAr')} maxLength={1500} error={errors.descAr} dirOverride="rtl" />
            <TextField label={t('f.descEn')} optional multiline rows={4} value={form.descEn} onChange={set('descEn')} maxLength={1500} error={errors.descEn} dirOverride="ltr" />
          </div>
          <TextField label={t('f.descUr')} optional multiline rows={3} value={form.descUr} onChange={set('descUr')} maxLength={1500} error={errors.descUr} dirOverride="rtl" />
          <div className="grid sm:grid-cols-2 gap-4">
            <TextField label={t('f.fabricAr')} optional value={form.fabricAr} onChange={set('fabricAr')} maxLength={200} error={errors.fabricAr} dirOverride="rtl" />
            <TextField label={t('f.fabricEn')} optional value={form.fabricEn} onChange={set('fabricEn')} maxLength={200} error={errors.fabricEn} dirOverride="ltr" />
            <TextField label={t('f.priceAr')} optional hint={t('f.priceHint')} value={form.priceAr} onChange={set('priceAr')} maxLength={120} error={errors.priceAr} dirOverride="rtl" />
            <TextField label={t('f.priceEn')} optional hint={t('f.priceHint')} value={form.priceEn} onChange={set('priceEn')} maxLength={120} error={errors.priceEn} dirOverride="ltr" />
            <TextField label={t('f.leadAr')} optional hint={t('f.leadHint')} value={form.leadAr} onChange={set('leadAr')} maxLength={80} error={errors.leadAr} dirOverride="rtl" />
            <TextField label={t('f.leadEn')} optional hint={t('f.leadHint')} value={form.leadEn} onChange={set('leadEn')} maxLength={80} error={errors.leadEn} dirOverride="ltr" />
          </div>
        </Card>
      )}

      <Card className="space-y-3">
        <div>
          <h2 className="font-extrabold">{t('f.images')}</h2>
          <p className="text-xs text-[#6B645C] leading-[1.9]">{isBulk ? t('prod.bulkHint') : t('f.imagesHint')}</p>
          {isBulk && form.images.length > 0 && (
            <p className="text-xs font-bold text-[#9A7835] mt-1">{t('prod.photosCount', { n: form.images.length, max: BULK_MAX })}</p>
          )}
        </div>

        {isBulk ? (
          <ImageUploader
            images={[]}
            max={BULK_MAX - form.images.length}
            onChange={(added) => setForm((f) => ({ ...f, images: [...f.images, ...added] }))}
            onNotice={(text) => toast(text, 'error')}
            onUploaded={session.onUploaded}
            onRemoved={session.onRemoved}
          />
        ) : (
          <ImageUploader
            images={form.images}
            max={8}
            onChange={(images) => setForm((f) => ({
              ...f, images,
              imageCaptions: images.map((url) => {
                const oldIndex = f.images.indexOf(url);
                return oldIndex >= 0 ? (f.imageCaptions[oldIndex] || { ar: '', en: '' }) : { ar: '', en: '' };
              }),
            }))}
            onNotice={(text) => toast(text, 'error')}
            onUploaded={session.onUploaded}
            onRemoved={session.onRemoved}
          />
        )}

        {isBulk && form.images.length > 1 && (
          <Button variant="ghost" onClick={copyFirstName}>
            {t('prod.copyFirstName')}
          </Button>
        )}

        {isBulk &&
          form.images.map((url, index) => {
            const row = rowOf(url);
            const open = Boolean(openRows[url]);
            const hasError = errors[`ar${index}`] || errors[`en${index}`];
            return (
              <div
                key={url}
                className={`rounded-2xl border p-3 sm:p-4 space-y-3 bg-[#FAF8F5] ${hasError ? 'border-[#B42318]' : 'border-[#1A1816]/10'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#9A7835]">{t('prod.productN', { n: index + 1 })}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveImage(index, -1)}
                      disabled={index === 0}
                      aria-label={t('prod.moveUp')}
                      className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#1A1816]/15 bg-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(index, 1)}
                      disabled={index === form.images.length - 1}
                      aria-label={t('prod.moveDown')}
                      className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#1A1816]/15 bg-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImage(url)}
                      aria-label={t('img.remove')}
                      className="h-9 w-9 inline-flex items-center justify-center rounded-lg bg-[#B42318] text-white cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <img src={url} alt="" className="w-16 h-16 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0 space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <TextField label={t('f.titleAr')} value={row.titleAr} onChange={setRow(url, 'titleAr')} maxLength={120} error={errors[`ar${index}`]} dirOverride="rtl" />
                      <TextField label={t('f.titleEn')} value={row.titleEn} onChange={setRow(url, 'titleEn')} maxLength={120} error={errors[`en${index}`]} dirOverride="ltr" />
                    </div>
                    <TextField label={t('f.titleUr')} optional value={row.titleUr} onChange={setRow(url, 'titleUr')} maxLength={120} dirOverride="rtl" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenRows((o) => ({ ...o, [url]: !o[url] }))}
                  aria-expanded={open}
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-extrabold text-[#0F5C4E] cursor-pointer"
                >
                  {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  {t('prod.moreDetails')}
                </button>

                {open && (
                  <div className="space-y-4 border-t border-[#1A1816]/10 pt-4">
                    <SelectField label={t('f.category')} value={row.categoryId || form.categoryId} onChange={setRow(url, 'categoryId')}>
                      {categoryOptions}
                    </SelectField>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <TextField label={t('f.descAr')} optional multiline rows={3} value={row.descAr} onChange={setRow(url, 'descAr')} maxLength={1500} dirOverride="rtl" />
                      <TextField label={t('f.descEn')} optional multiline rows={3} value={row.descEn} onChange={setRow(url, 'descEn')} maxLength={1500} dirOverride="ltr" />
                    </div>
                    <TextField label={t('f.descUr')} optional multiline rows={3} value={row.descUr} onChange={setRow(url, 'descUr')} maxLength={1500} dirOverride="rtl" />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <TextField label={t('f.fabricAr')} optional value={row.fabricAr} onChange={setRow(url, 'fabricAr')} maxLength={200} dirOverride="rtl" />
                      <TextField label={t('f.fabricEn')} optional value={row.fabricEn} onChange={setRow(url, 'fabricEn')} maxLength={200} dirOverride="ltr" />
                      <TextField label={t('f.priceAr')} optional hint={t('f.priceHint')} value={row.priceAr} onChange={setRow(url, 'priceAr')} maxLength={120} dirOverride="rtl" />
                      <TextField label={t('f.priceEn')} optional hint={t('f.priceHint')} value={row.priceEn} onChange={setRow(url, 'priceEn')} maxLength={120} dirOverride="ltr" />
                      <TextField label={t('f.leadAr')} optional hint={t('f.leadHint')} value={row.leadAr} onChange={setRow(url, 'leadAr')} maxLength={80} dirOverride="rtl" />
                      <TextField label={t('f.leadEn')} optional hint={t('f.leadHint')} value={row.leadEn} onChange={setRow(url, 'leadEn')} maxLength={80} dirOverride="ltr" />
                    </div>
                    {form.images.length > 1 && (
                      <Button variant="ghost" onClick={() => copyDetailsToAll(url)}>
                        {t('prod.copyDetailsAll')}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

        {!isBulk && form.images.length > 1 && (
          <Button variant="ghost" onClick={() => setForm((f) => ({
            ...f, imageCaptions: f.images.map(() => ({ ...(f.imageCaptions[0] || { ar: '', en: '' }) })),
          }))}>
            {t('prod.copyFirstPhotoTitle')}
          </Button>
        )}
        {!isBulk && form.images.map((url, index) => (
          <div key={`${url}-${index}`} className="grid sm:grid-cols-[72px_1fr_1fr] gap-3 items-center rounded-xl border border-[#1A1816]/10 p-3">
            <img src={url} alt="" className="w-[72px] h-[72px] rounded-lg object-cover" />
            <TextField label={`${t('prod.photoTitleAr')} #${index + 1}`} value={form.imageCaptions[index]?.ar || ''} maxLength={140} dirOverride="rtl" onChange={(event) => setForm((f) => ({ ...f, imageCaptions: f.imageCaptions.map((caption, i) => i === index ? { ...caption, ar: event.target.value } : caption) }))} />
            <TextField label={`${t('prod.photoTitleEn')} #${index + 1}`} value={form.imageCaptions[index]?.en || ''} maxLength={140} dirOverride="ltr" onChange={(event) => setForm((f) => ({ ...f, imageCaptions: f.imageCaptions.map((caption, i) => i === index ? { ...caption, en: event.target.value } : caption) }))} />
          </div>
        ))}
        {errors.images && (
          <p role="alert" className="text-sm font-bold text-[#B42318]">
            {errors.images}
          </p>
        )}
      </Card>

      <Card>
        <Checkbox label={t('f.featuredLabel')} checked={form.isFeatured} onChange={setFlag('isFeatured')} />
        <Checkbox label={t('f.visibleLabel')} checked={form.isActive} onChange={setFlag('isActive')} />
      </Card>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pb-6">
        <Button variant="ghost" onClick={() => navigate('/admin/products')} disabled={busy}>
          {t('cancel')}
        </Button>
        <Button type="submit" loading={busy}>
          {busy ? t('saving') : t('save')}
        </Button>
      </div>
    </form>
  );
}

export function ProductFormPage({ id }) {
  const { data, loading, error, reload } = useFetch(
    () => (id ? adminApi(`/api/products/admin/${id}`) : Promise.resolve(null)),
    [id]
  );
  if (loading) return <Spinner />;
  if (error) return <LoadError error={error} onRetry={reload} />;
  return <ProductForm key={id || 'new'} product={data} />;
}
