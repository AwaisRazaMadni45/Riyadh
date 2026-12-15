import { BookOpenCheck, Image, Inbox, MessageSquareQuote, PackagePlus, Wallet } from 'lucide-react';
import { adminApi } from '../api';
import { useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import { Button, Card, LoadError, PageHeader, Pill, Spinner, useFetch } from '../ui';

function Stat({ icon: Icon, label, value, tone = 'text-[#0F5C4E]' }) {
  return (
    <Card className="flex items-center gap-4">
      <span className="w-12 h-12 rounded-xl bg-[#F3EFE8] inline-flex items-center justify-center shrink-0">
        <Icon className={`w-6 h-6 ${tone}`} />
      </span>
      <div>
        <p className="text-2xl font-extrabold tabular-nums">{value}</p>
        <p className="text-xs font-bold text-[#6B645C]">{label}</p>
      </div>
    </Card>
  );
}

export function DashboardPage() {
  const { t, lang } = useAdminI18n();
  const { navigate } = useAdmin();
  const { data, loading, error, reload } = useFetch(() => adminApi('/api/admin/stats'));

  if (loading) return <Spinner />;
  if (error) return <LoadError error={error} onRetry={reload} />;

  const locale = lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB';

  return (
    <div className="space-y-6">
      <PageHeader title={t('dash.welcome')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Stat icon={Inbox} label={t('dash.newRequests')} value={data.newRequests} tone="text-[#B42318]" />
        <Stat icon={BookOpenCheck} label={t('dash.today')} value={data.requestsToday} />
        <Stat
          icon={Wallet}
          label={t('dash.sales')}
          value={`${data.sales.revenue.toLocaleString(locale)} ${t('currency')}`}
          tone="text-[#8A6728]"
        />
        <Stat icon={PackagePlus} label={t('dash.activeProducts')} value={`${data.activeProducts} / ${data.products}`} />
        <Stat icon={Image} label={t('dash.gallery')} value={data.gallery} />
        <Stat icon={MessageSquareQuote} label={t('dash.reviews')} value={data.reviews} />
      </div>

      <Card className="space-y-3">
        <h2 className="font-extrabold">{t('dash.quick')}</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={() => navigate('/admin/products/new')}>{t('dash.addProduct')}</Button>
          <Button variant="gold" onClick={() => navigate('/admin/gallery?new=1')}>
            {t('dash.addPhoto')}
          </Button>
          <Button variant="ghost" onClick={() => navigate('/admin/requests')}>
            {t('dash.viewRequests')}
          </Button>
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="font-extrabold">{t('dash.latest')}</h2>
        {data.latestRequests.length === 0 ? (
          <p className="text-sm text-[#6B645C]">{t('dash.noRequests')}</p>
        ) : (
          <ul className="divide-y divide-[#1A1816]/10">
            {data.latestRequests.map((request) => (
              <li key={request._id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-extrabold text-sm">{request.name}</p>
                  <p className="text-xs text-[#6B645C]" dir="ltr">
                    {request.phone}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Pill tone="gold">{t(`req.type.${request.type}`)}</Pill>
                  <Pill tone={request.status === 'new' ? 'red' : request.status === 'contacted' ? 'gold' : 'green'}>
                    {t(`req.status.${request.status}`)}
                  </Pill>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
