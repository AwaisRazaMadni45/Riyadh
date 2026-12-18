import { Eye, EyeOff, PackageOpen, Pencil, Plus, Search, Star, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORIES } from '../../data/catalog';
import { adminApi } from '../api';
import { categoryName, useAdmin } from '../context';
import { useAdminI18n } from '../i18n';
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  LoadError,
  PageHeader,
  Pagination,
  Pill,
  SelectField,
  Spinner,
  TextField,
  useFetch,
} from '../ui';

function useDebounced(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function ProductsListPage() {
  const { t, lang } = useAdminI18n();
  const { navigate, toast, handleError } = useAdmin();
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);
  // `q` is the search that is actually applied. It follows the typing after a
  // short pause, and the icon or Enter applies it immediately.
  const [q, setQ] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setQ(search.trim()), 450);
    return () => clearTimeout(timer);
  }, [search]);
  const runSearch = (event) => {
    event?.preventDefault();
    setQ(search.trim());
  };
  const clearSearch = () => {
    setSearch('');
    setQ('');
  };

  useEffect(() => setPage(1), [q, categoryId, status]);

  const { data, loading, error, reload } = useFetch(() => {
    const params = new URLSearchParams({ page, limit: 12 });
    if (q) params.set('q', q);
    if (categoryId) params.set('categoryId', categoryId);
    if (status) params.set('status', status);
    return adminApi(`/api/products/admin/list?${params}`);
  }, [q, categoryId, status, page]);

  const flip = async (product, field) => {
    try {
      await adminApi(`/api/products/${product._id}/flags`, {
        method: 'PATCH',
        body: { [field]: !product[field] },
      });
      reload();
    } catch (err) {
      handleError(err);
    }
  };

  const remove = async () => {
    try {
      await adminApi(`/api/products/${toDelete._id}`, { method: 'DELETE' });
      toast(t('deleted'));
      setToDelete(null);
      if (data.items.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (err) {
      handleError(err);
      setToDelete(null);
    }
  };

  const filtering = Boolean(q || categoryId || status);

  return (
    <div className="space-y-5">
      <PageHeader title={t('prod.title')}>
        <Button onClick={() => navigate('/admin/products/new')}>
          <Plus className="w-4 h-4" />
          {t('prod.add')}
        </Button>
      </PageHeader>

      <Card className="grid gap-3 sm:grid-cols-3">
        <form role="search" onSubmit={runSearch} className="relative sm:col-span-1">
          <TextField
            label={t('prod.searchPh')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            maxLength={80}
            autoComplete="off"
            style={{ paddingInlineEnd: search ? '4.75rem' : '2.75rem' }}
          />
          {search && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label={t('prod.clearSearch')}
              className="absolute end-11 top-[29px] h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#6B645C] hover:bg-[#F3EFE8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            aria-label={t('prod.searchBtn')}
            className="absolute end-1.5 top-[29px] h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#0F5C4E] hover:bg-[#F3EFE8] cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
        <SelectField label={t('f.category')} value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">{t('prod.allCategories')}</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title[lang]}
            </option>
          ))}
        </SelectField>
        <SelectField label={t('prod.visible')} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">{t('prod.anyStatus')}</option>
          <option value="active">{t('prod.active')}</option>
          <option value="hidden">{t('prod.hidden')}</option>
        </SelectField>
      </Card>

      {loading && !data ? (
        <Spinner />
      ) : error ? (
        <LoadError error={error} onRetry={reload} />
      ) : data.items.length === 0 ? (
        <EmptyState
          icon={PackageOpen}
          title={filtering ? t('prod.noMatch') : t('prod.empty')}
          hint={filtering ? '' : t('prod.emptyHint')}
        >
          {!filtering && <Button onClick={() => navigate('/admin/products/new')}>{t('prod.add')}</Button>}
        </EmptyState>
      ) : (
        <>
          <ul className="space-y-3">
            {data.items.map((product) => (
              <li key={product._id}>
                <Card className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <img
                    src={product.images[0]}
                    alt=""
                    loading="lazy"
                    className="w-full sm:w-24 h-40 sm:h-24 rounded-xl object-cover bg-[#F3EFE8] shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <p className="font-extrabold leading-[1.9]">{product.title[lang] || product.title.ar}</p>
                    <p className="text-xs text-[#6B645C]">{categoryName(CATEGORIES, product.categoryId, lang)}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.isFeatured && <Pill tone="gold">{t('prod.featured')}</Pill>}
                      <Pill tone={product.isActive ? 'green' : 'red'}>
                        {product.isActive ? t('prod.active') : t('prod.hidden')}
                      </Pill>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="ghost"
                      aria-label={t('prod.toggleFeatured')}
                      title={t('prod.toggleFeatured')}
                      onClick={() => flip(product, 'isFeatured')}
                      className="!px-3"
                    >
                      <Star className={`w-4 h-4 ${product.isFeatured ? 'fill-[#C5A059] text-[#C5A059]' : ''}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      aria-label={t('prod.toggleVisible')}
                      title={t('prod.toggleVisible')}
                      onClick={() => flip(product, 'isActive')}
                      className="!px-3"
                    >
                      {product.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </Button>
                    <Button variant="ghost" onClick={() => navigate(`/admin/products/${product._id}`)}>
                      <Pencil className="w-4 h-4" />
                      {t('edit')}
                    </Button>
                    <Button variant="danger" aria-label={t('delete')} onClick={() => setToDelete(product)} className="!px-3">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </>
      )}

      {toDelete && (
        <ConfirmDialog
          title={t('prod.deleteTitle')}
          text={t('prod.deleteText')}
          onConfirm={remove}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
