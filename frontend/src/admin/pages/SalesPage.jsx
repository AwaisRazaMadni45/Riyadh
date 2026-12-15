import { Plus, Receipt, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { adminApi } from '../api';
import { useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import { Button, Card, ConfirmDialog, EmptyState, LoadError, Modal, PageHeader, Spinner, TextField, useFetch } from '../ui';

function SaleForm({ onClose, onSaved }) {
  const { t } = useAdminI18n();
  const { toast, handleError } = useAdmin();
  const [form, setForm] = useState({ productName: '', quantity: '1', price: '', customerName: '', customerPhone: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.productName.trim()) next.productName = t('required');
    if (!form.customerName.trim()) next.customerName = t('required');
    if (!Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 1) next.quantity = t('invalid');
    if (form.price === '' || Number(form.price) < 0 || Number.isNaN(Number(form.price))) next.price = t('invalid');
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    try {
      await adminApi('/api/orders', {
        method: 'POST',
        body: {
          productName: form.productName,
          quantity: Number(form.quantity),
          price: Number(form.price),
          customerName: form.customerName,
          customerPhone: form.customerPhone,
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
    <Modal title={t('sal.newTitle')} onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <TextField label={t('sal.product')} value={form.productName} onChange={set('productName')} maxLength={160} error={errors.productName} />
        <div className="grid grid-cols-2 gap-4">
          <TextField label={t('sal.qty')} type="number" inputMode="numeric" min="1" value={form.quantity} onChange={set('quantity')} error={errors.quantity} dirOverride="ltr" />
          <TextField label={t('sal.price')} type="number" inputMode="decimal" min="0" value={form.price} onChange={set('price')} error={errors.price} dirOverride="ltr" />
        </div>
        <TextField label={t('sal.customer')} value={form.customerName} onChange={set('customerName')} maxLength={80} error={errors.customerName} />
        <TextField label={t('sal.phone')} optional type="tel" value={form.customerPhone} onChange={set('customerPhone')} maxLength={30} dirOverride="ltr" />
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose} disabled={busy}>{t('cancel')}</Button>
          <Button type="submit" loading={busy}>{busy ? t('saving') : t('save')}</Button>
        </div>
      </form>
    </Modal>
  );
}

export function SalesPage() {
  const { t, lang } = useAdminI18n();
  const { toast, handleError } = useAdmin();
  const { data, loading, error, reload } = useFetch(() => adminApi('/api/orders'));
  const [adding, setAdding] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const locale = lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB';

  const remove = async () => {
    try {
      await adminApi(`/api/orders/${toDelete._id}`, { method: 'DELETE' });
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
      <PageHeader title={t('sal.title')}>
        <Button onClick={() => setAdding(true)}>
          <Plus className="w-4 h-4" />
          {t('sal.add')}
        </Button>
      </PageHeader>

      {loading && !data ? (
        <Spinner />
      ) : error ? (
        <LoadError error={error} onRetry={reload} />
      ) : data.orders.length === 0 ? (
        <EmptyState icon={Receipt} title={t('sal.empty')} hint={t('sal.emptyHint')}>
          <Button onClick={() => setAdding(true)}>{t('sal.add')}</Button>
        </EmptyState>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <p className="text-xs font-bold text-[#6B645C]">{t('sal.revenue')}</p>
              <p className="text-2xl font-extrabold tabular-nums">
                {data.totalRevenue.toLocaleString(locale)} {t('currency')}
              </p>
            </Card>
            <Card>
              <p className="text-xs font-bold text-[#6B645C]">{t('sal.count')}</p>
              <p className="text-2xl font-extrabold tabular-nums">{data.totalOrders}</p>
            </Card>
          </div>

          <ul className="space-y-3">
            {data.orders.map((order) => (
              <li key={order._id}>
                <Card className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-extrabold">{order.productName}</p>
                    <p className="text-xs text-[#6B645C]">
                      {order.customerName}
                      {order.customerPhone && (
                        <>
                          {' · '}
                          <span dir="ltr">{order.customerPhone}</span>
                        </>
                      )}
                    </p>
                    <p className="text-xs text-[#6B645C]">
                      {t('sal.date')}: {new Date(order.createdAt).toLocaleDateString(locale)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-end">
                      <p className="text-xs text-[#6B645C] tabular-nums">
                        {order.quantity} × {order.price.toLocaleString(locale)}
                      </p>
                      <p className="font-extrabold tabular-nums">
                        {(order.quantity * order.price).toLocaleString(locale)} {t('currency')}
                      </p>
                    </div>
                    <Button variant="danger" className="!px-3" aria-label={t('delete')} onClick={() => setToDelete(order)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </>
      )}

      {adding && (
        <SaleForm
          onClose={() => setAdding(false)}
          onSaved={() => {
            setAdding(false);
            reload();
          }}
        />
      )}
      {toDelete && (
        <ConfirmDialog title={t('sal.deleteTitle')} text={t('sal.deleteText')} onConfirm={remove} onCancel={() => setToDelete(null)} />
      )}
    </div>
  );
}
