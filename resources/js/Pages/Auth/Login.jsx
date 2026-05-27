import Checkbox from '@/Components/Checkbox';
import SiteLogo from '@/Components/SiteLogo';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useCallback, useMemo, useState } from 'react';
import { getSiteName } from '@/utils/site';

function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(trimmed)) {
        return 'Invalid email address.';
    }
    return '';
}

function validatePassword(value) {
    if (!value) return 'Password is required.';
    return '';
}

function FieldError({ message, id }) {
    if (!message) return null;
    return (
        <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-red-400" role="alert">
            <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{message}</span>
        </p>
    );
}

function InputIcon({ children }) {
    return (
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35">
            {children}
        </span>
    );
}

function WorkspaceArt() {
    return (
        <div className="pointer-events-none relative mt-14 hidden h-48 w-full max-w-md lg:block">
            <svg viewBox="0 0 420 180" fill="none" className="h-full w-full" aria-hidden="true">
                <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#E52E2E" stopOpacity="0" />
                        <stop offset="50%" stopColor="#E52E2E" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#FBE383" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path
                    d="M0 120 Q 105 60, 210 100 T 420 80"
                    stroke="url(#lineGrad)"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.7"
                />
                <path
                    d="M0 150 Q 140 90, 280 130 T 420 110"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                    fill="none"
                />
                <rect x="24" y="36" width="110" height="68" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
                <rect x="36" y="50" width="48" height="6" rx="3" fill="rgba(229,46,46,0.5)" />
                <rect x="36" y="64" width="72" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
                <rect x="36" y="74" width="56" height="4" rx="2" fill="rgba(255,255,255,0.08)" />
                <rect x="155" y="20" width="130" height="88" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
                <circle cx="175" cy="44" r="10" fill="rgba(229,46,46,0.25)" />
                <rect x="195" y="38" width="70" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
                <rect x="170" y="62" width="90" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.06)" />
                <rect x="305" y="48" width="90" height="72" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
                <rect x="318" y="62" width="64" height="40" rx="6" fill="rgba(229,46,46,0.12)" />
                <rect x="318" y="110" width="40" height="4" rx="2" fill="rgba(255,255,255,0.12)" />
            </svg>
            <div className="absolute -right-4 top-2 h-20 w-20 rounded-full bg-vbox-red/20 blur-2xl" />
            <div className="absolute bottom-0 left-8 h-16 w-16 rounded-full bg-vbox-gold/10 blur-2xl" />
        </div>
    );
}

export default function Login({ status, canResetPassword }) {
    const { settings = {} } = usePage().props;
    const siteName = getSiteName(settings);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [touched, setTouched] = useState({ email: false, password: false });
    const [clientErrors, setClientErrors] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [submitAttempted, setSubmitAttempted] = useState(false);

    const emailError = useMemo(() => {
        if (errors.email) return errors.email;
        if (submitAttempted || touched.email) return clientErrors.email;
        return '';
    }, [errors.email, clientErrors.email, submitAttempted, touched.email]);

    const passwordError = useMemo(() => {
        if (errors.password) return errors.password;
        if (submitAttempted || touched.password) return clientErrors.password;
        return '';
    }, [errors.password, clientErrors.password, submitAttempted, touched.password]);

    const inputClass = (hasError) =>
        `w-full rounded-xl border bg-white/[0.06] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/55 placeholder:opacity-100 focus:bg-white/[0.09] focus:ring-2 ${
            hasError
                ? 'border-red-400/50 focus:border-red-400 focus:ring-red-400/20'
                : 'border-white/10 focus:border-vbox-red/60 focus:ring-vbox-red/20'
        }`;

    const runValidation = useCallback((fields = { email: data.email, password: data.password }) => {
        const next = {
            email: validateEmail(fields.email),
            password: validatePassword(fields.password),
        };
        setClientErrors(next);
        return !next.email && !next.password;
    }, [data.email, data.password]);

    const handleEmailChange = (value) => {
        setData('email', value);
        if (errors.email) clearErrors('email');
        if (touched.email || submitAttempted) {
            setClientErrors((prev) => ({ ...prev, email: validateEmail(value) }));
        }
    };

    const handlePasswordChange = (value) => {
        setData('password', value);
        if (errors.password) clearErrors('password');
        if (touched.password || submitAttempted) {
            setClientErrors((prev) => ({ ...prev, password: validatePassword(value) }));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        setSubmitAttempted(true);
        setTouched({ email: true, password: true });

        if (!runValidation()) return;

        post(route('login'), {
            onFinish: () => reset('password'),
            onError: () => setShowPassword(false),
        });
    };

    return (
        <>
            <Head title={`Sign In - ${siteName}`} />

            <div className="relative min-h-screen overflow-hidden bg-[#080606] text-white">
                {/* Ambient background */}
                <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background: 'radial-gradient(ellipse 80% 60% at 20% 40%, rgba(229,46,46,0.14) 0%, transparent 55%), radial-gradient(ellipse 60% 50% at 85% 20%, rgba(251,227,131,0.06) 0%, transparent 50%), linear-gradient(165deg, #0a0707 0%, #1a1210 45%, #120e0e 100%)',
                    }}
                />
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.9) 1px, transparent 1px)',
                        backgroundSize: '56px 56px',
                    }}
                />
                <div className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-vbox-red/10 blur-[100px]" />
                <div className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-vbox-gold/5 blur-[80px]" />

                {/* Top bar */}
                <header className="relative z-20 flex items-center justify-between px-6 py-6 lg:px-10">
                    <Link href="/" className="transition opacity-90 hover:opacity-100">
                        <SiteLogo variant="footer" />
                    </Link>
                    <Link
                        href="/"
                        className="text-sm font-medium text-white/50 transition hover:text-white"
                    >
                        ← Back to website
                    </Link>
                </header>

                {/* Main content */}
                <div className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-6xl flex-col items-center gap-12 px-6 pb-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-10">
                    {/* Left — brand story */}
                    <div className="w-full flex-1 pt-4 lg:max-w-lg lg:pt-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-vbox-red">
                            Admin workspace
                        </p>
                        <h1 className="mt-4 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                            Run{' '}
                            <span className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                                {siteName}
                            </span>
                            {' '}from here
                        </h1>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-white/55">
                            Your pages, channels, pricing, and content — everything you build and maintain lives in one place.
                        </p>
                        <WorkspaceArt />
                    </div>

                    {/* Right — login form */}
                    <div className="w-full flex-1 lg:max-w-[420px]">
                        <div className="animate-slide-up overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_32px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                            <div className="h-px bg-gradient-to-r from-transparent via-vbox-red/80 to-transparent" />

                            <div className="p-8 sm:p-9">
                                <div className="mb-7">
                                    <h2 className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">
                                        Sign in
                                    </h2>
                                    <p className="mt-2 text-sm leading-relaxed text-white/45">
                                        Enter your credentials to open the dashboard.
                                    </p>
                                </div>

                                {status && (
                                    <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                                        <svg className="mt-0.5 h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {status}
                                    </div>
                                )}

                                <form onSubmit={submit} className="space-y-5" noValidate>
                                    <div>
                                        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white/70">
                                            Email address <span className="text-vbox-red">*</span>
                                        </label>
                                        <div className="relative">
                                            <InputIcon>
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                                </svg>
                                            </InputIcon>
                                            <input
                                                id="email"
                                                type="email"
                                                name="email"
                                                value={data.email}
                                                autoComplete="username"
                                                autoFocus
                                                aria-invalid={Boolean(emailError)}
                                                aria-describedby={emailError ? 'email-error' : undefined}
                                                onChange={(e) => handleEmailChange(e.target.value)}
                                                onBlur={() => {
                                                    setTouched((t) => ({ ...t, email: true }));
                                                    setClientErrors((prev) => ({ ...prev, email: validateEmail(data.email) }));
                                                }}
                                                className={inputClass(Boolean(emailError))}
                                                placeholder="Enter your email address"
                                            />
                                        </div>
                                        <FieldError message={emailError} id="email-error" />
                                    </div>

                                    <div>
                                        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-white/70">
                                            Password <span className="text-vbox-red">*</span>
                                        </label>
                                        <div className="relative">
                                            <InputIcon>
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                                </svg>
                                            </InputIcon>
                                            <input
                                                id="password"
                                                type={showPassword ? 'text' : 'password'}
                                                name="password"
                                                value={data.password}
                                                autoComplete="current-password"
                                                aria-invalid={Boolean(passwordError)}
                                                aria-describedby={passwordError ? 'password-error' : undefined}
                                                onChange={(e) => handlePasswordChange(e.target.value)}
                                                onBlur={() => {
                                                    setTouched((t) => ({ ...t, password: true }));
                                                    setClientErrors((prev) => ({ ...prev, password: validatePassword(data.password) }));
                                                }}
                                                className={`${inputClass(Boolean(passwordError))} pr-12`}
                                                placeholder="Enter your password"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((v) => !v)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-white/35 transition hover:bg-white/10 hover:text-white/70"
                                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            >
                                                {showPassword ? (
                                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                                    </svg>
                                                ) : (
                                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                        <FieldError message={passwordError} id="password-error" />
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                                        <label className="flex cursor-pointer select-none items-center gap-2.5">
                                            <Checkbox
                                                name="remember"
                                                checked={data.remember}
                                                onChange={(e) => setData('remember', e.target.checked)}
                                                className="rounded border-white/20 bg-white/5 text-vbox-red shadow-sm focus:ring-vbox-red/30"
                                            />
                                            <span className="text-sm text-white/55">Remember me</span>
                                        </label>

                                        {canResetPassword && (
                                            <Link
                                                href={route('password.request')}
                                                className="text-sm font-semibold text-vbox-red transition hover:text-vbox-red-bright hover:underline"
                                            >
                                                Forgot password?
                                            </Link>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="group relative mt-1 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-vbox-red to-vbox-red-bright px-4 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_32px_rgba(229,46,46,0.35)] transition hover:shadow-[0_16px_40px_rgba(229,46,46,0.45)] disabled:cursor-not-allowed disabled:opacity-65"
                                    >
                                        {processing ? (
                                            <>
                                                <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                </svg>
                                                Signing in…
                                            </>
                                        ) : (
                                            <>
                                                Log in
                                                <svg className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>

                        <p className="mt-6 text-center text-xs text-white/25">
                            © {new Date().getFullYear()} {siteName}. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
