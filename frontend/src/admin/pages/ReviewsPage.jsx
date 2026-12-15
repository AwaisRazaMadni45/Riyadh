import { Eye, EyeOff, MessageSquareQuote, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { adminApi } from '../api';
import { useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import { Button, Card, Checkbox, ConfirmDialog, EmptyState, LoadError, Modal, PageHeader, Pill, SelectField, Spinner, TextField, useFetch } from '../ui';

const toBody = (review, patch = {}) => ({
  name: review.name,
  text: review.text,
  location: review.location,
  rating: review.rating,
  isVisible: review.isVisible,
  ...patch,
});

function ReviewForm({ review, onClose, onSaved }) {
  const { t } = useAdminI18n();
  const { toast, handleError } = useAdmin();
  const [form, setForm] = useState({
    nameAr: review?.name?.ar || '',
    nameEn: review?.name?.en || '',
    textAr: review?.text?.ar || '',
    textEn: review?.text?.en || '',
    locationAr: review?.location?.ar || '',
    locationEn: review?.location?.en || '',
    rating: review?.rating || 5,
    isVisible: review?.isVisible !== false,
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.nameAr.trim() && !form.nameEn.trim()) next.name = t('rev.needName');
    if (!form.textAr.trim() && !form.textEn.trim()) next.text = t('rev.needText');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    try {
      await adminApi(review ? `/api/reviews/${review._id}` : '/api/reviews', {
        method: review ? 'PUT' : 'POST',
        body: {
          name: { ar: form.nameAr, en: form.nameEn },
          text: { ar: form.textAr, en: form.textEn },
          location: { ar: form.locationAr, en: form.locationEn },
          rating: Number(form.rating),
          isVisible: form.isVisible,
        },
      });
      toast(t('saved'));
      onSaved();
    } catch (error) {
      handleError(error);
      setBusy(false);
    }
  };

  return (
    <Modal title={review ? t('rev.editTitle') : t('rev.newTitle')} onClose={onClose} wide>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label={t('rev.nameAr')} value={form.nameAr} onChange={set('nameAr')} maxLength={80} error={errors.name} dirOverride="rtl" />
          <TextField label={t('rev.nameEn')} value={form.nameEn} onChange={set('nameEn')} maxLength={80} dirOverride="ltr" />
          <TextField label={t('rev.textAr')} multiline rows={4} value={form.textAr} onChange={set('textAr')} maxLength={600} error={errors.text} dirOverride="rtl" />
          <TextField label={t('rev.textEn')} multiline rows={4} value={form.textEn} onChange={set('textEn')} maxLength={600} dirOverride="ltr" />
          <TextField label={t('rev.locationAr')} optional value={form.locationAr} onChange={set('locationAr')} maxLength={80} dirOverride="rtl" />
          <TextField label={t('rev.locationEn')} optional value={form.locationEn} onChange={set('locationEn')} maxLength={80} dirOverride="ltr" />
        </div>
        <SelectField label={t('rev.rating')} value={form.rating} onChange={set('rating')}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {t('rev.stars', { n })}
            </option>
          ))}
        </SelectField>
        <Checkbox label={t('rev.show')} checked={form.isVisible} onChange={(e) => setForm((f) => ({ ...f, isVisible: e.target.checked }))} />
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose} disabled={busy}>{t('cancel')}</Button>
          <Button type="submit" loading={busy}>{busy ? t('saving') : t('save')}</Button>
        </div>
      </form>
    </Modal>
  );
}

export function ReviewsAdminPage() {
  const { t, lang } = useAdminI18n();
  const { toast, handleError } = useAdmin();
  const { data, loading, error, reload } = useFetch(() => adminApi('/api/reviews/admin/list'));
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  const toggle = async (review) => {
    try {
      await adminApi(`/api/reviews/${review._id}`, {
        method: 'PUT',
        body: toBody(review, { isVisible: !review.isVisible }),
      });
      reload();
    } catch (err) {
      handleError(err);
    }
  };

  const remove = async () => {
    try {
      await adminApi(`/api/reviews/${toDelete._id}`, { method: 'DELETE' });
      toast(t('deleted'));
      setToDelete(null);
      reload();
    } catch (err) {
      handleError(err);
      setToDelete(null);
    }
  };

  const pick = (value) => value?.[lang] || value?.ar || value?.en || '';

  return (
    <div className="space-y-5">
      <PageHeader title={t('rev.title')}>
        <Button onClick={() => setEditing({})}>
          <Plus className="w-4 h-4" />
          {t('rev.add')}
        </Button>
      </PageHeader>

      {loading && !data ? (
        <Spinner />
      ) : error ? (
        <LoadError error={error} onRetry={reload} />
      ) : data.length === 0 ? (
        <EmptyState icon={MessageSquareQuote} title={t('rev.empty')} hint={t('rev.emptyHint')}>
          <Button onClick={() => setEditing({})}>{t('rev.add')}</Button>
        </EmptyState>
      ) : (
        <ul className="space-y-3">
          {data.map((review) => (
            <li key={review._id}>
              <Card className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-extrabold leading-[1.9]">{pick(review.name)}</p>
                    <p className="text-xs text-[#6B645C]">{pick(review.location)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#8A6728]">
                      <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                      {review.rating}
                    </span>
                    {!review.isVisible && <Pill tone="red">{t('rev.hidden')}</Pill>}
                  </div>
                </div>
                <p className="text-sm leading-[2]">{pick(review.text)}</p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="ghost" onClick={() => toggle(review)} aria-label={t('rev.show')}>
                    {review.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </Button>
                  <Button variant="ghost" onClick={() => setEditing(review)}>
                    <Pencil className="w-4 h-4" />
                    {t('edit')}
                  </Button>
                  <Button variant="danger" className="!px-3" aria-label={t('delete')} onClick={() => setToDelete(review)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <ReviewForm
          review={editing._id ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
        />
      )}
      {toDelete && (
        <ConfirmDialog title={t('rev.deleteTitle')} text={t('rev.deleteText')} onConfirm={remove} onCancel={() => setToDelete(null)} />
      )}
    </div>
  );
}
