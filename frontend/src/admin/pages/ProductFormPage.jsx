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

  const set = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));
  const setFlag = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.checked }));

  const validate = () => {
    const next = {};
    if (!form.categoryId) next.categoryId = t('required');
    if (!form.titleAr.trim()) next.titleAr = t('required');
    if (!form.titleEn.trim()) next.titleEn = t('required');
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
    const body = {
      categoryId: form.categoryId,
      title: { ar: form.titleAr, en: form.titleEn, ur: form.titleUr },
      description: { ar: form.descAr, en: form.descEn, ur: form.descUr },
      fabric: { ar: form.fabricAr, en: form.fabricEn },
      priceText: { ar: form.priceAr, en: form.priceEn },
      leadTime: { ar: form.leadAr, en: form.leadEn },
      images: form.images,
      isFeatured: form.isFeatured,
      isActive: form.isActive,
    };
    try {
      await adminApi(product ? `/api/products/${product._id}` : '/api/products', {
        method: product ? 'PUT' : 'POST',
        body,
      });
      session.markSaved();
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

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <PageHeader title={product ? t('prod.editTitle') : t('prod.newTitle')}>
        <Button variant="ghost" onClick={() => navigate('/admin/products')}>
          {t('back')}
        </Button>
      </PageHeader>

      <Card className="space-y-4">
        <SelectField label={t('f.category')} value={form.categoryId} onChange={set('categoryId')} error={errors.categoryId}>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title[lang]}
            </option>
          ))}
        </SelectField>
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label={t('f.titleAr')} value={form.titleAr} onChange={set('titleAr')} maxLength={120} error={errors.titleAr} dirOverride="rtl" />
          <TextField label={t('f.titleEn')} value={form.titleEn} onChange={set('titleEn')} maxLength={120} error={errors.titleEn} dirOverride="ltr" />
        </div>
        <TextField label={t('f.titleUr')} optional value={form.titleUr} onChange={set('titleUr')} maxLength={120} error={errors.titleUr} dirOverride="rtl" />
      </Card>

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

      <Card className="space-y-3">
        <div>
          <h2 className="font-extrabold">{t('f.images')}</h2>
          <p className="text-xs text-[#6B645C]">{t('f.imagesHint')}</p>
        </div>
        <ImageUploader
          images={form.images}
          max={8}
          onChange={(images) => setForm((f) => ({ ...f, images }))}
          onNotice={(text) => toast(text, 'error')}
          onUploaded={session.onUploaded}
          onRemoved={session.onRemoved}
        />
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
