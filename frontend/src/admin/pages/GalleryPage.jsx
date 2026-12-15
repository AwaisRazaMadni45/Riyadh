import { ImageOff, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '../../data/catalog';
import { apiRequest } from '../../lib/api';
import { adminApi } from '../api';
import { categoryName, useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import { ImageUploader, useUploadSession } from '../ImageUploader';
import { Button, Card, ConfirmDialog, EmptyState, LoadError, Modal, PageHeader, SelectField, Spinner, TextField, useFetch } from '../ui';

export function PhotoForm({ photo, onClose, onSaved }) {
  const { t, lang } = useAdminI18n();
  const { toast, handleError } = useAdmin();
  const session = useUploadSession();
  const [form, setForm] = useState({
    categoryId: photo?.categoryId || CATEGORIES[0].id,
    image: photo?.image || '',
    images: [],
    captionAr: photo?.caption?.ar || '',
    captionEn: photo?.caption?.en || '',
  });
  // Each new photo gets its own title: { [photo link]: { ar, en } }
  const [captions, setCaptions] = useState({});
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));
  const captionOf = (url) => captions[url] || { ar: '', en: '' };
  const setCaption = (url, field) => (event) =>
    setCaptions((c) => ({ ...c, [url]: { ...captionOf(url), [field]: event.target.value } }));
  const copyFirst = () => {
    const first = captionOf(form.images[0]);
    setCaptions(Object.fromEntries(form.images.map((url) => [url, { ...first }])));
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (photo) {
      if (!form.image) next.image = t('f.needImage');
      if (!form.captionAr.trim()) next.captionAr = t('required');
      if (!form.captionEn.trim()) next.captionEn = t('required');
    } else {
      if (form.images.length === 0) next.image = t('f.needImage');
      form.images.forEach((url, index) => {
        if (!captionOf(url).ar.trim()) next[`ar${index}`] = t('required');
        if (!captionOf(url).en.trim()) next[`en${index}`] = t('required');
      });
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    try {
      if (photo) {
        await adminApi(`/api/gallery/${photo._id}`, {
          method: 'PUT',
          body: {
            categoryId: form.categoryId,
            image: form.image,
            caption: { ar: form.captionAr, en: form.captionEn },
          },
        });
        toast(t('saved'));
      } else {
        await adminApi('/api/gallery/bulk', {
          method: 'POST',
          body: {
            items: form.images.map((image) => ({
              categoryId: form.categoryId,
              image,
              caption: captionOf(image),
            })),
          },
        });
        toast(t('gal.addedMany', { n: form.images.length }));
      }
      session.markSaved();
      onSaved();
    } catch (error) {
      handleError(error);
      setBusy(false);
    }
  };

  return (
    <Modal title={photo ? t('gal.editTitle') : t('gal.newTitle')} onClose={onClose} wide>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-bold">{photo ? t('gal.photo') : t('gal.photos')}</p>
          {!photo && <p className="text-xs text-[#6B645C] leading-[1.9]">{t('gal.bulkHint')}</p>}
          <ImageUploader
            images={photo ? (form.image ? [form.image] : []) : form.images}
            max={photo ? 1 : 20}
            onChange={(images) =>
              setForm((f) => (photo ? { ...f, image: images[0] || '' } : { ...f, images }))
            }
            onNotice={(text) => toast(text, 'error')}
            onUploaded={session.onUploaded}
            onRemoved={session.onRemoved}
          />
          {errors.image && <p role="alert" className="text-xs font-bold text-[#B42318]">{errors.image}</p>}
        </div>

        <SelectField label={t('f.category')} value={form.categoryId} onChange={set('categoryId')}>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title[lang]}
            </option>
          ))}
        </SelectField>

        {photo ? (
          <div className="grid sm:grid-cols-2 gap-4">
            <TextField label={t('gal.captionAr')} value={form.captionAr} onChange={set('captionAr')} maxLength={140} error={errors.captionAr} dirOverride="rtl" />
            <TextField label={t('gal.captionEn')} value={form.captionEn} onChange={set('captionEn')} maxLength={140} error={errors.captionEn} dirOverride="ltr" />
          </div>
        ) : (
          form.images.length > 0 && (
            <div className="space-y-3">
              {form.images.length > 1 && (
                <Button variant="ghost" onClick={copyFirst}>
                  {t('gal.copyFirst')}
                </Button>
              )}
              {form.images.map((url, index) => (
                <div key={url} className="flex gap-3 items-start p-3 rounded-xl border border-[#1A1816]/10 bg-[#FAF8F5]">
                  <img src={url} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 grid sm:grid-cols-2 gap-3">
                    <TextField label={`${t('gal.captionAr')} #${index + 1}`} value={captionOf(url).ar} onChange={setCaption(url, 'ar')} maxLength={140} error={errors[`ar${index}`]} dirOverride="rtl" />
                    <TextField label={`${t('gal.captionEn')} #${index + 1}`} value={captionOf(url).en} onChange={setCaption(url, 'en')} maxLength={140} error={errors[`en${index}`]} dirOverride="ltr" />
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose} disabled={busy}>{t('cancel')}</Button>
          <Button type="submit" loading={busy}>{busy ? t('saving') : t('save')}</Button>
        </div>
      </form>
    </Modal>
  );
}

export function GalleryAdminPage() {
  const { t, lang } = useAdminI18n();
  const { toast, handleError } = useAdmin();
  const { data, loading, error, reload } = useFetch(() => apiRequest('/api/gallery'));
  const [editing, setEditing] = useState(() =>
    new URLSearchParams(window.location.search).get('new') ? {} : null
  );
  const [toDelete, setToDelete] = useState(null);

  const remove = async () => {
    try {
      await adminApi(`/api/gallery/${toDelete._id}`, { method: 'DELETE' });
      toast(t('deleted'));
      setToDelete(null);
      reload();
    } catch (err) {
      handleError(err);
      setToDelete(null);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader title={t('gal.title')}>
        <Button onClick={() => setEditing({})}>
          <Plus className="w-4 h-4" />
          {t('gal.add')}
        </Button>
      </PageHeader>

      {loading && !data ? (
        <Spinner />
      ) : error ? (
        <LoadError error={error} onRetry={reload} />
      ) : data.length === 0 ? (
        <EmptyState icon={ImageOff} title={t('gal.empty')} hint={t('gal.emptyHint')}>
          <Button onClick={() => setEditing({})}>{t('gal.add')}</Button>
        </EmptyState>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.map((photo) => (
            <li key={photo._id}>
              <Card className="!p-0 overflow-hidden">
                <img src={photo.image} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover bg-[#F3EFE8]" />
                <div className="p-4 space-y-3">
                  <div>
                    <p className="font-extrabold leading-[1.9]">{photo.caption[lang] || photo.caption.ar}</p>
                    <p className="text-xs text-[#6B645C]">{categoryName(CATEGORIES, photo.categoryId, lang)}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" className="flex-1" onClick={() => setEditing(photo)}>
                      <Pencil className="w-4 h-4" />
                      {t('edit')}
                    </Button>
                    <Button variant="danger" aria-label={t('delete')} className="!px-3" onClick={() => setToDelete(photo)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <PhotoForm
          photo={editing._id ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
        />
      )}
      {toDelete && (
        <ConfirmDialog title={t('gal.deleteTitle')} text={t('gal.deleteText')} onConfirm={remove} onCancel={() => setToDelete(null)} />
      )}
    </div>
  );
}
