import { CheckCircle2, Loader2, MessageCircle, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';
import { ApiError, apiRequest } from '../lib/api';

const PHONE_OK = /^\+?\d{7,15}$/;
const inputClass =
  'w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816]';

export function RequestForm() {
  const { lang, t, isRtl } = useLanguage();
  const [values, setValues] = useState({ name: '', phone: '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [failure, setFailure] = useState('');

  const set = (field) => (event) => setValues((v) => ({ ...v, [field]: event.target.value }));
  const rtl = isRtl ? 'leading-[2.1]' : '';

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = t(UI.live.errName);
    if (!PHONE_OK.test(values.phone.replace(/[\s()-]/g, ''))) next.phone = t(UI.live.errPhone);
    if (!values.message.trim()) next.message = t(UI.live.errMessage);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'sending' || !validate()) return;
    setStatus('sending');
    setFailure('');
    try {
      await apiRequest('/api/contact', {
        method: 'POST',
        body: {
          type: 'contact',
          name: values.name,
          phone: values.phone.replace(/[\s()-]/g, ''),
          message: values.message,
          website: values.website,
          language: lang,
        },
      });
      setStatus('sent');
    } catch (error) {
      setFailure(error instanceof ApiError && error.code === 'RATE_LIMITED' ? t(UI.live.errRate) : t(UI.live.errSend));
      setStatus('idle');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="w-full p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#0F5C4E] space-y-4 text-center">
        <CheckCircle2 className="w-12 h-12 mx-auto text-[#0F5C4E]" />
        <h2 className={`text-xl font-extrabold text-[#1A1816] ${rtl}`}>{t(UI.live.successTitle)}</h2>
        <p className={`text-sm text-[#52525B] ${rtl}`}>{t(UI.live.successText)}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={getWhatsAppUrl(lang, values.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F5C4E] text-white border border-[#C5A059] font-extrabold text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            {t(UI.live.whatsappBtn)}
          </a>
          <button
            type="button"
            onClick={() => {
              setValues({ name: '', phone: '', message: '', website: '' });
              setStatus('idle');
            }}
            className="min-h-[46px] px-6 py-3 rounded-xl border border-[#1A1816]/20 text-sm font-bold cursor-pointer"
          >
            {t(UI.live.newMessage)}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="w-full p-6 sm:p-8 rounded-2xl bg-white border border-[#1A1816]/10 shadow-xs space-y-4"
    >
      <h2 className={`text-xl font-extrabold text-[#1A1816] ${rtl}`}>{t(UI.live.formTitle)}</h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className={`text-sm font-bold text-[#1A1816] ${rtl}`}>{t(UI.live.name)}</span>
          <input
            value={values.name}
            onChange={set('name')}
            autoComplete="name"
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
          {errors.name && <span className={`block text-xs text-[#B42318] font-bold ${rtl}`}>{errors.name}</span>}
        </label>
        <label className="block space-y-1.5">
          <span className={`text-sm font-bold text-[#1A1816] ${rtl}`}>{t(UI.live.phone)}</span>
          <input
            value={values.phone}
            onChange={set('phone')}
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder="05xxxxxxxx"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass}
          />
          {errors.phone && <span className={`block text-xs text-[#B42318] font-bold ${rtl}`}>{errors.phone}</span>}
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className={`text-sm font-bold text-[#1A1816] ${rtl}`}>{t(UI.live.message)}</span>
        <textarea
          rows={4}
          value={values.message}
          onChange={set('message')}
          maxLength={2000}
          placeholder={t(UI.contactPage.quickMsgPlaceholder)}
          aria-invalid={Boolean(errors.message)}
          className={inputClass}
        />
        {errors.message && <span className={`block text-xs text-[#B42318] font-bold ${rtl}`}>{errors.message}</span>}
      </label>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </label>
      </div>

      {failure && (
        <p role="alert" className={`text-sm font-bold text-[#B42318] ${rtl}`}>
          {failure}{' '}
          <a
            href={getWhatsAppUrl(lang, values.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {t(UI.live.whatsappBtn)}
          </a>
        </p>
      )}

      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] disabled:opacity-70 text-white border border-[#C5A059] font-extrabold text-sm transition-colors cursor-pointer"
        >
          {status === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 text-[#EAD8B3]" />}
          {status === 'sending' ? t(UI.live.sending) : t(UI.live.send)}
        </button>
        <a
          href={BUSINESS.phone.telHref}
          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1A1816] text-[#EAD8B3] font-extrabold text-sm"
        >
          <Phone className="w-4 h-4 text-[#C5A059]" />
          {t(BUSINESS.phone.callLabel)}
        </a>
      </div>
    </form>
  );
}
