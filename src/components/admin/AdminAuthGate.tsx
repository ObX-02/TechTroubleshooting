import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';

interface AdminAuthGateProps {
  onAuthenticated: (token: string, username: string) => void;
  onBackToSite: () => void;
}

type AuthStatus = 'loading' | 'unclaimed' | 'ready' | 'error';

export function AdminAuthGate({ onAuthenticated, onBackToSite }: AdminAuthGateProps) {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [mode, setMode] = useState<'env' | 'claimed' | 'unclaimed'>('unclaimed');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/admin/status')
      .then(async (res) => {
        if (!res.ok) throw new Error('Status check failed');
        const data = (await res.json()) as {
          configured?: boolean;
          mode?: 'env' | 'claimed' | 'unclaimed';
        };
        if (!active) return;
        const resolvedMode = data.mode ?? (data.configured ? 'env' : 'unclaimed');
        setMode(resolvedMode);
        setStatus(resolvedMode === 'unclaimed' ? 'unclaimed' : 'ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim();
    if (cleanUser.length < 3) {
      setFormError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 6) {
      setFormError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    setFormError('');
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: cleanUser, password }),
      });
      const data = (await res.json()) as {
        token?: string;
        username?: string;
        error?: string;
      };
      if (!res.ok || !data.token) {
        if (res.status === 409) {
          setMode('claimed');
          setStatus('ready');
        }
        setFormError(data.error || 'Could not complete admin setup.');
        return;
      }
      onAuthenticated(data.token, data.username || cleanUser);
    } catch {
      setFormError('Network error while connecting to server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setFormError('Please enter both username and password.');
      return;
    }
    setSubmitting(true);
    setFormError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = (await res.json()) as {
        token?: string;
        username?: string;
        error?: string;
      };
      if (!res.ok || !data.token) {
        setFormError(data.error || 'Invalid username or password.');
        return;
      }
      onAuthenticated(data.token, data.username || username.trim());
    } catch {
      setFormError('Network error while connecting to server.');
    } finally {
      setSubmitting(false);
    }
  };

  const isSetup = status === 'unclaimed';

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#082A6B] via-[#0B3C95] to-[#0B5FD9] px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-white/15 bg-white shadow-2xl overflow-hidden">
        <div className="bg-[#051D4D] px-6 py-6 text-white text-center">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FACC15] text-[#082A6B]">
            {isSetup ? <ShieldCheck className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
          </div>
          <h1 className="font-display text-xl font-extrabold tracking-tight">
            {isSetup ? 'Set Up Admin Login' : 'Admin Sign In'}
          </h1>
          <p className="mt-1 text-xs text-blue-100/85">
            Tech<span className="text-[#FACC15] font-semibold">Troubleshooting</span> Management
            Console
          </p>
        </div>

        <div className="p-6 sm:p-7">
          {status === 'loading' && (
            <p className="py-8 text-center text-sm text-slate-600">Checking security status...</p>
          )}

          {status === 'error' && (
            <div className="space-y-4 text-center py-4">
              <p className="text-sm text-red-700">
                Could not reach the authentication server. Please refresh the page and try again.
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-md bg-[#082A6B] px-4 py-2 text-sm font-bold text-white hover:bg-[#0B5FD9] cursor-pointer"
              >
                Retry Connection
              </button>
            </div>
          )}

          {(status === 'unclaimed' || status === 'ready') && (
            <form
              onSubmit={isSetup ? handleSetup : handleLogin}
              className="space-y-4"
              noValidate
            >
              {isSetup && (
                <div className="rounded-lg border border-[#DCE5F2] bg-[#EAF2FF] px-3.5 py-2.5 text-xs text-[#082A6B] leading-relaxed">
                  First-run protection: choose your admin username and password once. It will be
                  salted and hashed on the server and locked immediately afterward.
                </div>
              )}

              {!isSetup && mode === 'claimed' && (
                <p className="text-xs text-slate-500">
                  Enter the admin username and password you registered for this server session.
                </p>
              )}

              {formError && (
                <p
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
                >
                  {formError}
                </p>
              )}

              <div>
                <label
                  htmlFor="admin-username"
                  className="block text-xs font-bold text-[#082A6B] mb-1.5"
                >
                  Username
                </label>
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter admin username"
                  autoFocus
                  className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold text-[#082A6B] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={isSetup ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] pl-3.5 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#082A6B] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {isSetup && (
                  <p className="mt-1 text-[11px] text-slate-500">
                    Minimum 6 characters (8+ recommended for production).
                  </p>
                )}
              </div>

              {isSetup && (
                <div>
                  <label
                    htmlFor="admin-confirm"
                    className="block text-xs font-bold text-[#082A6B] mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="admin-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full rounded-md border border-[#DCE5F2] bg-[#F4F7FC] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B5FD9] focus:bg-white focus:outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-md bg-[#FACC15] px-4 py-2.5 text-sm font-bold text-[#082A6B] hover:bg-[#fde047] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting
                  ? 'Verifying...'
                  : isSetup
                  ? 'Create Admin Login & Open Dashboard'
                  : 'Sign In to Dashboard'}
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-[#DCE5F2] flex items-center justify-center">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FD9] hover:underline cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Live Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
