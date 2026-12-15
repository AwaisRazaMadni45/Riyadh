import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '../../data/catalog';
import { apiRequest } from '../../lib/api';
import { adminApi } from '../api';
import { useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import { Button, Card, LoadError, PageHeader, Spinner, TextField, useFetch } from '../ui';

const SERVER_FIELDS = {
  phone: 'phone',
  whatsapp: 'whatsapp',
  'address.ar': 'addressAr',
  'address.en': 'addressEn',
  mapsUrl: 'mapsUrl',
  'hours.ar': 'hoursAr',
  'hours.en': 'hoursEn',
  'social.instagram': 'instagram',
  'social.facebook': 'facebook',
  'social.x': 'x',
};

function toForm(settings) {
  const prices = {};
  CATEGORIES.forEach((category) => {
    const entry = (settings.categoryPrices || []).find((item) => item.categoryId === category.id);
    prices[category.id] = { ar: entry?.text?.ar || '', en: entry?.text?.en || '' };
  });
  return {
    phone: settings.phone || '',
    whatsapp: settings.whatsapp || '',
    addressAr: settings.address?.ar || '',
    addressEn: settings.address?.en || '',
    mapsUrl: settings.mapsUrl || '',
    hoursAr: settings.hours?.ar || '',
    hoursEn: settings.hours?.en || '',
    instagram: settings.social?.instagram || '',
    facebook: settings.social?.facebook || '',
    x: settings.social?.x || '',
    stats: (settings.stats || []).map((stat) => ({
      value: String(stat.value ?? ''),
      labelAr: stat.label?.ar || '',
      labelEn: stat.label?.en || '',
    })),
    prices,
  };
}

function ShopForm({ settings }) {
  const { t, lang, errorText } = useAdminI18n();
  const { toast, handleError } = useAdmin();
  const [form, setForm] = useState(() => toForm(settings));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));
  const setStat = (index, field) => (event) =>
    setForm((f) => ({
      ...f,
      stats: f.stats.map((stat, i) => (i === index ? { ...stat, [field]: event.target.value } : stat)),
    }));
  const setPrice = (id, field) => (event) =>
    setForm((f) => ({ ...f, prices: { ...f.prices, [id]: { ...f.prices[id], [field]: event.target.value } } }));

  const validate = () => {
    const next = {};
    if (!form.phone.trim()) next.phone = t('required');
    if (!form.whatsapp.trim()) next.whatsapp = t('required');
    if (!form.addressAr.trim()) next.addressAr = t('required');
    if (!form.addressEn.trim()) next.addressEn = t('required');
    if (!form.hoursAr.trim()) next.hoursAr = t('required');
    if (!form.hoursEn.trim()) next.hoursEn = t('required');
    ['mapsUrl', 'instagram', 'facebook', 'x'].forEach((field) => {
      if (form[field].trim() && !/^https?:\/\//i.test(form[field].trim())) next[field] = t('set.linkHint');
    });
    form.stats.forEach((stat, index) => {
      const used = stat.value !== '' || stat.labelAr.trim() || stat.labelEn.trim();
      if (!used) return;
      if (stat.value === '' || Number(stat.value) < 0 || Number.isNaN(Number(stat.value))) next[`stat${index}value`] = t('invalid');
      if (!stat.labelAr.trim()) next[`stat${index}labelAr`] = t('required');
      if (!stat.labelEn.trim()) next[`stat${index}labelEn`] = t('required');
    });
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
    try {
      await adminApi('/api/settings', {
        method: 'PUT',
        body: {
          phone: form.phone,
          whatsapp: form.whatsapp,
          address: { ar: form.addressAr, en: form.addressEn },
          mapsUrl: form.mapsUrl,
          hours: { ar: form.hoursAr, en: form.hoursEn },
          social: { instagram: form.instagram, facebook: form.facebook, x: form.x },
          stats: form.stats
            .filter((stat) => stat.value !== '' || stat.labelAr.trim() || stat.labelEn.trim())
            .map((stat) => ({ value: Number(stat.value), label: { ar: stat.labelAr, en: stat.labelEn } })),
          categoryPrices: CATEGORIES.filter((c) => form.prices[c.id].ar.trim() || form.prices[c.id].en.trim()).map((c) => ({
            categoryId: c.id,
            text: form.prices[c.id],
          })),
        },
      });
      toast(t('saved'));
    } catch (error) {
      const mapped = SERVER_FIELDS[error.details?.field];
      if (error.code === 'VALIDATION_ERROR' && mapped) {
        setErrors({ [mapped]: t('invalid') });
        toast(errorText(error), 'error');
      } else {
        handleError(error);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Card className="space-y-4">
        <h2 className="font-extrabold">{t('set.shop')}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label={t('set.phone')} type="tel" value={form.phone} onChange={set('phone')} error={errors.phone} dirOverride="ltr" />
          <TextField label={t('set.whatsapp')} type="tel" value={form.whatsapp} onChange={set('whatsapp')} error={errors.whatsapp} dirOverride="ltr" />
          <TextField label={t('set.addressAr')} value={form.addressAr} onChange={set('addressAr')} maxLength={200} error={errors.addressAr} dirOverride="rtl" />
          <TextField label={t('set.addressEn')} value={form.addressEn} onChange={set('addressEn')} maxLength={200} error={errors.addressEn} dirOverride="ltr" />
          <TextField label={t('set.hoursAr')} value={form.hoursAr} onChange={set('hoursAr')} maxLength={120} error={errors.hoursAr} dirOverride="rtl" />
          <TextField label={t('set.hoursEn')} value={form.hoursEn} onChange={set('hoursEn')} maxLength={120} error={errors.hoursEn} dirOverride="ltr" />
        </div>
        <TextField label={t('set.mapsUrl')} optional value={form.mapsUrl} onChange={set('mapsUrl')} maxLength={300} error={errors.mapsUrl} dirOverride="ltr" />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="font-extrabold">{t('set.social')}</h2>
          <p className="text-xs text-[#6B645C]">{t('set.socialHint')}</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <TextField label={t('set.instagram')} optional value={form.instagram} onChange={set('instagram')} error={errors.instagram} dirOverride="ltr" />
          <TextField label={t('set.facebook')} optional value={form.facebook} onChange={set('facebook')} error={errors.facebook} dirOverride="ltr" />
          <TextField label={t('set.x')} optional value={form.x} onChange={set('x')} error={errors.x} dirOverride="ltr" />
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="font-extrabold">{t('set.stats')}</h2>
          <p className="text-xs text-[#6B645C] leading-[1.9]">{t('set.statsHint')}</p>
        </div>
        {form.stats.map((stat, index) => (
          <div key={index} className="grid sm:grid-cols-[110px_1fr_1fr_auto] gap-3 items-start">
            <TextField label={t('set.statValue')} type="number" inputMode="numeric" min="0" value={stat.value} onChange={setStat(index, 'value')} error={errors[`stat${index}value`]} dirOverride="ltr" />
            <TextField label={t('set.statLabelAr')} value={stat.labelAr} onChange={setStat(index, 'labelAr')} maxLength={60} error={errors[`stat${index}labelAr`]} dirOverride="rtl" />
            <TextField label={t('set.statLabelEn')} value={stat.labelEn} onChange={setStat(index, 'labelEn')} maxLength={60} error={errors[`stat${index}labelEn`]} dirOverride="ltr" />
            <Button
              variant="ghost"
              className="sm:mt-[28px] !px-3"
              aria-label={t('set.removeStat')}
              onClick={() => setForm((f) => ({ ...f, stats: f.stats.filter((_, i) => i !== index) }))}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
        {form.stats.length < 6 && (
          <Button
            variant="ghost"
            onClick={() => setForm((f) => ({ ...f, stats: [...f.stats, { value: '', labelAr: '', labelEn: '' }] }))}
          >
            <Plus className="w-4 h-4" />
            {t('set.addStat')}
          </Button>
        )}
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="font-extrabold">{t('set.prices')}</h2>
          <p className="text-xs text-[#6B645C] leading-[1.9]">{t('set.pricesHint')}</p>
        </div>
        {CATEGORIES.map((category) => (
          <div key={category.id} className="space-y-2 pb-3 border-b border-[#1A1816]/10 last:border-0">
            <p className="text-sm font-extrabold text-[#0F5C4E]">{category.title[lang]}</p>
            <div className="grid sm:grid-cols-2 gap-3">
              <TextField label={t('set.priceAr')} optional value={form.prices[category.id].ar} onChange={setPrice(category.id, 'ar')} maxLength={100} dirOverride="rtl" />
              <TextField label={t('set.priceEn')} optional value={form.prices[category.id].en} onChange={setPrice(category.id, 'en')} maxLength={100} dirOverride="ltr" />
            </div>
          </div>
        ))}
      </Card>

      <div className="flex justify-end">
        <Button type="submit" loading={busy} className="w-full sm:w-auto">
          {busy ? t('saving') : t('save')}
        </Button>
      </div>
    </form>
  );
}

function PasswordForm() {
  const { t, errorText } = useAdminI18n();
  const { toast } = useAdmin();
  const [form, setForm] = useState({ current: '', next: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.current) next.current = t('required');
    if (form.next.length < 8) next.next = t('set.newPassword');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    try {
      await adminApi('/api/admin/password', {
        method: 'PUT',
        body: { currentPassword: form.current, newPassword: form.next },
      });
      toast(t('set.passwordChanged'));
      setForm({ current: '', next: '' });
    } catch (error) {
      if (error.code === 'WRONG_PASSWORD') setErrors({ current: errorText(error) });
      else if (error.code === 'SAME_PASSWORD') setErrors({ next: errorText(error) });
      else toast(errorText(error), 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card>
      <form onSubmit={submit} noValidate className="space-y-4">
        <h2 className="font-extrabold">{t('set.password')}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <TextField label={t('set.currentPassword')} type="password" autoComplete="current-password" value={form.current} onChange={(e) => setForm((f) => ({ ...f, current: e.target.value }))} error={errors.current} dirOverride="ltr" />
          <TextField label={t('set.newPassword')} type="password" autoComplete="new-password" value={form.next} onChange={(e) => setForm((f) => ({ ...f, next: e.target.value }))} error={errors.next} dirOverride="ltr" />
        </div>
        <Button type="submit" variant="gold" loading={busy}>
          {t('set.changePassword')}
        </Button>
      </form>
    </Card>
  );
}

export function SettingsPage() {
  const { t } = useAdminI18n();
  const { data, loading, error, reload } = useFetch(() => apiRequest('/api/settings'));

  return (
    <div className="space-y-5">
      <PageHeader title={t('set.title')} />
      {loading ? <Spinner /> : error ? <LoadError error={error} onRetry={reload} /> : <ShopForm settings={data} />}
      <PasswordForm />
    </div>
  );
}
