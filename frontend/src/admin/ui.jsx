import { AlertCircle, Loader2, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { useAdminI18n } from './i18n';

const inputBase =
  'w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white border text-sm text-[#1A1816] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/25 focus:border-[#0F5C4E]';

export function Button({ variant = 'primary', loading = false, className = '', children, ...props }) {
  const styles = {
    primary: 'bg-[#0F5C4E] hover:bg-[#0B463B] text-white border border-[#C5A059]',
    gold: 'bg-[#C5A059] hover:bg-[#B38F4B] text-[#171513]',
    ghost: 'bg-white hover:bg-[#F3EFE8] text-[#1A1816] border border-[#1A1816]/20',
    danger: 'bg-[#B42318] hover:bg-[#912018] text-white',
  };
  return (
    <button
      type="button"
      {...props}
      disabled={loading || props.disabled}
      className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${styles[variant]} ${className}`}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}

function FieldShell({ label, hint, error, optional, htmlFor, children }) {
  const { t } = useAdminI18n();
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-bold text-[#1A1816]">
        {label}
        {optional && <span className="ms-1 font-normal text-[#6B645C]">{t('optional')}</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-[#6B645C]">{hint}</p>}
      {error && (
        <p role="alert" className="flex items-center gap-1 text-xs font-bold text-[#B42318]">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ label, hint, error, optional, multiline = false, rows = 3, dirOverride, ...props }) {
  const id = useId();
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <FieldShell label={label} hint={hint} error={error} optional={optional} htmlFor={id}>
      <Tag
        id={id}
        {...(multiline ? { rows } : {})}
        dir={dirOverride}
        aria-invalid={Boolean(error)}
        {...props}
        className={`${inputBase} ${error ? 'border-[#B42318]' : 'border-[#1A1816]/20'}`}
      />
    </FieldShell>
  );
}

export function SelectField({ label, error, children, ...props }) {
  const id = useId();
  return (
    <FieldShell label={label} error={error} htmlFor={id}>
      <select
        id={id}
        {...props}
        className={`${inputBase} ${error ? 'border-[#B42318]' : 'border-[#1A1816]/20'}`}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export function Checkbox({ label, ...props }) {
  return (
    <label className="flex items-center gap-3 min-h-[44px] cursor-pointer">
      <input type="checkbox" {...props} className="w-5 h-5 accent-[#0F5C4E] cursor-pointer" />
      <span className="text-sm font-bold text-[#1A1816]">{label}</span>
    </label>
  );
}

export function Card({ className = '', children }) {
  return (
    <div className={`bg-white rounded-2xl border border-[#1A1816]/10 shadow-xs p-4 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function PageHeader({ title, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <h1 className="text-xl sm:text-2xl font-extrabold text-[#1A1816]">{title}</h1>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

export function Spinner({ label }) {
  const { t } = useAdminI18n();
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-[#6B645C]">
      <Loader2 className="w-6 h-6 animate-spin text-[#0F5C4E]" />
      <span className="text-sm font-bold">{label || t('loading')}</span>
    </div>
  );
}

export function LoadError({ error, onRetry }) {
  const { t, errorText } = useAdminI18n();
  return (
    <Card className="text-center space-y-3">
      <AlertCircle className="w-10 h-10 mx-auto text-[#B42318]" />
      <p className="font-extrabold">{t('loadFailed')}</p>
      <p className="text-sm text-[#6B645C]">{errorText(error)}</p>
      <Button variant="ghost" onClick={onRetry}>
        {t('retry')}
      </Button>
    </Card>
  );
}

export function EmptyState({ icon: Icon, title, hint, children }) {
  return (
    <Card className="text-center py-12 space-y-3">
      {Icon && <Icon className="w-12 h-12 mx-auto text-[#C5A059]" />}
      <p className="text-lg font-extrabold">{title}</p>
      {hint && <p className="text-sm text-[#6B645C] max-w-md mx-auto">{hint}</p>}
      {children && <div className="pt-2">{children}</div>}
    </Card>
  );
}

export function Modal({ title, onClose, children, wide = false }) {
  const { t } = useAdminI18n();
  const ref = useRef(null);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#171513]/70 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`w-full ${wide ? 'sm:max-w-2xl' : 'sm:max-w-lg'} max-h-[92vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl border-2 border-[#C5A059] shadow-2xl focus:outline-none`}
      >
        <div className="sticky top-0 bg-white flex items-center justify-between gap-3 px-5 py-4 border-b border-[#1A1816]/10 z-10">
          <h2 className="text-lg font-extrabold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('cancel')}
            className="w-10 h-10 rounded-full hover:bg-[#F3EFE8] inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({ title, text, confirmLabel, onConfirm, onCancel }) {
  const { t } = useAdminI18n();
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title={title} onClose={busy ? () => {} : onCancel}>
      <p className="text-sm text-[#3F3F46] leading-[2] mb-5">{text}</p>
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
        <Button variant="ghost" onClick={onCancel} disabled={busy}>
          {t('cancel')}
        </Button>
        <Button variant="danger" onClick={confirm} loading={busy}>
          {confirmLabel || t('delete')}
        </Button>
      </div>
    </Modal>
  );
}

export function Pagination({ page, pages, onChange }) {
  const { t } = useAdminI18n();
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-3 pt-4">
      <Button variant="ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        {t('prev')}
      </Button>
      <span className="text-sm font-bold text-[#6B645C]">{t('pageOf', { page, pages })}</span>
      <Button variant="ghost" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        {t('next')}
      </Button>
    </div>
  );
}

export function Pill({ tone = 'gray', children }) {
  const tones = {
    gray: 'bg-[#F3EFE8] text-[#3F3F46]',
    green: 'bg-[#DDF3EC] text-[#0B463B]',
    gold: 'bg-[#F7EBCF] text-[#7A5A14]',
    red: 'bg-[#FDE4E1] text-[#912018]',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Toasts({ items, onDismiss }) {
  return (
    <div className="fixed bottom-4 inset-x-0 z-[80] flex flex-col items-center gap-2 px-4 pointer-events-none">
      {items.map((toast) => (
        <div
          key={toast.id}
          role={toast.tone === 'error' ? 'alert' : 'status'}
          className={`pointer-events-auto max-w-md w-full flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-bold ${
            toast.tone === 'error' ? 'bg-[#B42318] text-white' : 'bg-[#0F5C4E] text-white'
          }`}
        >
          <span className="flex-1 leading-[1.9]">{toast.text}</span>
          <button type="button" onClick={() => onDismiss(toast.id)} aria-label="OK" className="cursor-pointer shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

// Loads data once and again whenever `deps` change.
export function useFetch(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    setState((current) => ({ ...current, loading: true, error: null }));
    fetcher()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error) => active && setState({ data: null, loading: false, error }));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  return { ...state, reload: () => setTick((n) => n + 1) };
}
