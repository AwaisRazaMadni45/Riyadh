import { Eye, EyeOff, Globe, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { API_ENABLED, apiRequest } from '../../lib/api';
import { setToken } from '../api';
import { useAdminI18n } from '../i18n';
import { Button, TextField } from '../ui';

export function LoginPage({ notice, onLoggedIn }) {
  const { t, errorText, toggleLang } = useAdminI18n();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!username.trim()) next.username = t('required');
    if (!password) next.password = t('required');
    setFieldErrors(next);
    setError('');
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    try {
      const result = await apiRequest('/api/admin/login', { method: 'POST', body: { username, password } });
      setToken(result.token);
      onLoggedIn(result.admin);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[#171513]">
      <div className="w-full max-w-md bg-white rounded-2xl border-2 border-[#C5A059] shadow-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-xl bg-[#0F5C4E] text-[#EAD8B3] inline-flex items-center justify-center">
              <LockKeyhole className="w-6 h-6" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#8A6728]">{t('brand')}</p>
              <h1 className="text-xl font-extrabold">{t('login.title')}</h1>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleLang}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-xl border border-[#C5A059] text-sm font-extrabold cursor-pointer"
          >
            <Globe className="w-4 h-4 text-[#C5A059]" />
            {t('switchLang')}
          </button>
        </div>

        <p className="text-sm text-[#6B645C]">{t('login.sub')}</p>

        {!API_ENABLED && (
          <p role="alert" className="text-sm font-bold text-[#B42318] bg-[#FDE4E1] rounded-xl p-3 leading-[1.9]">
            {t('login.noApi')}
          </p>
        )}
        {notice && (
          <p role="status" className="text-sm font-bold text-[#7A5A14] bg-[#F7EBCF] rounded-xl p-3 leading-[1.9]">
            {notice}
          </p>
        )}

        <form onSubmit={submit} noValidate className="space-y-4">
          <TextField
            label={t('login.username')}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            dirOverride="ltr"
            error={fieldErrors.username}
          />
          <div className="relative">
            <TextField
              label={t('login.password')}
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              dirOverride="ltr"
              error={fieldErrors.password}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? t('login.hide') : t('login.show')}
              className="absolute end-2 top-[30px] w-10 h-10 inline-flex items-center justify-center text-[#6B645C] cursor-pointer"
            >
              {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {error && (
            <p role="alert" className="text-sm font-bold text-[#B42318] leading-[1.9]">
              {error}
            </p>
          )}

          <Button type="submit" loading={busy} disabled={!API_ENABLED} className="w-full">
            {busy ? t('login.submitting') : t('login.submit')}
          </Button>
        </form>
      </div>
    </div>
  );
}
