import { Inbox, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORIES } from '../../data/catalog';
import { adminApi } from '../api';
import { categoryName, useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import { Button, Card, ConfirmDialog, EmptyState, LoadError, PageHeader, Pagination, Pill, SelectField, Spinner, useFetch } from '../ui';

const STATUSES = ['new', 'contacted', 'closed'];
const STATUS_TONE = { new: 'red', contacted: 'gold', closed: 'green' };

export function RequestsPage() {
  const { t, lang } = useAdminI18n();
  const { toast, handleError, refreshCounts } = useAdmin();
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => setPage(1), [type, status]);

  const { data, loading, error, reload } = useFetch(() => {
    const params = new URLSearchParams({ page, limit: 10 });
    if (type) params.set('type', type);
    if (status) params.set('status', status);
    return adminApi(`/api/contact?${params}`);
  }, [type, status, page]);

  const locale = lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB';

  const changeStatus = async (request, next) => {
    if (request.status === next) return;
    try {
      await adminApi(`/api/contact/${request._id}`, { method: 'PATCH', body: { status: next } });
      reload();
      refreshCounts();
    } catch (err) {
      handleError(err);
    }
  };

  const remove = async () => {
    try {
      await adminApi(`/api/contact/${toDelete._id}`, { method: 'DELETE' });
      toast(t('deleted'));
      setToDelete(null);
      if (data.items.length === 1 && page > 1) setPage(page - 1);
      else reload();
      refreshCounts();
    } catch (err) {
      handleError(err);
      setToDelete(null);
    }
  };

  const whatsappLink = (phone) => `https://wa.me/${phone.replace(/\D/g, '')}`;

  return (
    <div className="space-y-5">
      <PageHeader title={t('req.title')} />

      <Card className="grid sm:grid-cols-2 gap-3">
        <SelectField label={t('req.allTypes')} value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">{t('req.allTypes')}</option>
          {['contact', 'quote', 'visit'].map((value) => (
            <option key={value} value={value}>
              {t(`req.type.${value}`)}
            </option>
          ))}
        </SelectField>
        <SelectField label={t('req.allStatuses')} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">{t('req.allStatuses')}</option>
          {STATUSES.map((value) => (
            <option key={value} value={value}>
              {t(`req.status.${value}`)}
            </option>
          ))}
        </SelectField>
      </Card>

      {loading && !data ? (
        <Spinner />
      ) : error ? (
        <LoadError error={error} onRetry={reload} />
      ) : data.items.length === 0 ? (
        <EmptyState icon={Inbox} title={t('req.empty')} hint={t('req.emptyHint')} />
      ) : (
        <>
          <ul className="space-y-3">
            {data.items.map((request) => (
              <li key={request._id}>
                <Card className={`space-y-3 ${request.status === 'new' ? 'border-[#B42318]/40' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-extrabold text-base">{request.name}</p>
                      <p className="text-sm text-[#6B645C]" dir="ltr">
                        {request.phone}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Pill tone="gold">{t(`req.type.${request.type}`)}</Pill>
                      <Pill tone={STATUS_TONE[request.status]}>{t(`req.status.${request.status}`)}</Pill>
                    </div>
                  </div>

                  {request.message && (
                    <p className="text-sm leading-[2] whitespace-pre-line bg-[#FAF8F5] rounded-xl p-3">{request.message}</p>
                  )}

                  <dl className="grid sm:grid-cols-3 gap-2 text-xs">
                    {request.service && (
                      <div>
                        <dt className="font-bold text-[#6B645C]">{t('req.service')}</dt>
                        <dd className="font-extrabold">
                          {request.service === 'other' ? t('req.other') : categoryName(CATEGORIES, request.service, lang)}
                        </dd>
                      </div>
                    )}
                    {request.area && (
                      <div>
                        <dt className="font-bold text-[#6B645C]">{t('req.area')}</dt>
                        <dd className="font-extrabold">{request.area}</dd>
                      </div>
                    )}
                    {request.preferredDate && (
                      <div>
                        <dt className="font-bold text-[#6B645C]">{t('req.date')}</dt>
                        <dd className="font-extrabold">{request.preferredDate}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="font-bold text-[#6B645C]">{t('req.received')}</dt>
                      <dd className="font-extrabold">{new Date(request.createdAt).toLocaleString(locale)}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={`tel:${request.phone}`}
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-xl bg-[#171513] text-[#EAD8B3] text-sm font-extrabold"
                    >
                      <Phone className="w-4 h-4" />
                      {t('req.call')}
                    </a>
                    <a
                      href={whatsappLink(request.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-xl bg-[#0F5C4E] text-white border border-[#C5A059] text-sm font-extrabold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t('req.whatsapp')}
                    </a>
                    <div className="flex items-center gap-1 ms-auto" role="group" aria-label={t('req.setStatus')}>
                      {STATUSES.map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => changeStatus(request, value)}
                          aria-pressed={request.status === value}
                          className={`min-h-[44px] px-3 rounded-xl text-xs font-extrabold border cursor-pointer ${
                            request.status === value
                              ? 'bg-[#C5A059] border-[#C5A059] text-[#171513]'
                              : 'bg-white border-[#1A1816]/20 text-[#3F3F46]'
                          }`}
                        >
                          {t(`req.status.${value}`)}
                        </button>
                      ))}
                      <Button variant="danger" className="!px-3" aria-label={t('delete')} onClick={() => setToDelete(request)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </>
      )}

      {toDelete && (
        <ConfirmDialog title={t('req.deleteTitle')} text={t('req.deleteText')} onConfirm={remove} onCancel={() => setToDelete(null)} />
      )}
    </div>
  );
}
